#!/bin/sh
# Production deploy, run on the server by the `deploy` user's SSH key, which is pinned to this
# script in authorized_keys:
#   restrict,command="/opt/scandic-digital/deploy.sh" ssh-ed25519 AAAA… github-actions-deploy
# The CD job (.github/workflows/docker.yml) connects with  SSH_ORIGINAL_COMMAND="<digest> <ghcr-user>",
# where <digest> is the sha256 digest of the image that job just built, and sends its GITHUB_TOKEN
# on stdin, used only to pull from GHCR and logged out afterwards. Pulling by digest means the
# server runs exactly what CI built, never whatever a tag happens to point at.
#
# Steps: validate input → back up the SQLite DB (online, VACUUM INTO) → pull → restart → health
# check → on failure, roll back to the image that was running before. Run from /opt/scandic-digital.
# This file is not updated by CD: copy it to the server by hand when it changes (HANDOFF.md §5).
set -eu

APP_DIR=/opt/scandic-digital
IMAGE=ghcr.io/amila1621/slit
KEEP_BACKUPS=14
KEEP_FAILURE_LOGS=10
HEALTH_TIMEOUT=90

cd "$APP_DIR"
log() { printf '[deploy %s] %s\n' "$(date -u +%H:%M:%S)" "$*"; }

# ── Input ────────────────────────────────────────────────────────────────────
set -f  # no globbing while splitting the untrusted command line
# shellcheck disable=SC2086
set -- ${SSH_ORIGINAL_COMMAND:-}
set +f
DIGEST="${1:-}"
GHCR_USER="${2:-}"
echo "$DIGEST" | grep -Eq '^sha256:[0-9a-f]{64}$' || { log "refusing: expected an image digest (sha256:<64 hex>)"; exit 2; }
echo "$GHCR_USER" | grep -Eq '^[A-Za-z0-9-]{1,39}$' || { log "refusing: bad GHCR user"; exit 2; }
IFS= read -r GHCR_TOKEN || true
[ -n "$GHCR_TOKEN" ] || { log "refusing: no registry token on stdin"; exit 2; }

NEW_IMAGE="$IMAGE@$DIGEST"
SHORT=$(echo "$DIGEST" | cut -c8-19)

# Only one deploy at a time.
exec 9>"$APP_DIR/.deploy.lock"
flock -n 9 || { log "another deploy is running"; exit 3; }

# ── Back up the database ─────────────────────────────────────────────────────
mkdir -p backups
STAMP=$(date -u +%Y%m%d-%H%M%S)
BACKUP="app-$STAMP-before-$SHORT.db"
if docker compose ps --status running --quiet app | grep -q .; then
  log "backing up database → backups/$BACKUP"
  # VACUUM INTO writes a consistent copy while the app keeps running. $BACKUP is built from
  # a timestamp and validated hex, so it is safe inside the SQL string.
  docker compose exec -T -e BACKUP="$BACKUP" app node -e '
    const { PrismaClient } = require("/app/node_modules/@prisma/client");
    const p = new PrismaClient();
    p.$executeRawUnsafe("VACUUM INTO '\''/app/data/" + process.env.BACKUP + "'\''")
      .then(() => p.$disconnect())
      .catch((e) => { console.error(e); process.exit(1); });'
  docker compose cp "app:/app/data/$BACKUP" "backups/$BACKUP"
  docker compose exec -T app rm -f "/app/data/$BACKUP"
  ls -1t backups/app-*.db 2>/dev/null | tail -n +$((KEEP_BACKUPS + 1)) | xargs -r rm -f
else
  log "app not running - skipping backup"
fi

# ── Remember what is running now, for rollback ───────────────────────────────
PREV_IMAGE_ID=$(docker compose images -q app 2>/dev/null | head -n 1 || true)
if [ -n "$PREV_IMAGE_ID" ]; then
  docker tag "$PREV_IMAGE_ID" "$IMAGE:rollback"
fi

# ── Pull and restart ─────────────────────────────────────────────────────────
log "pulling $NEW_IMAGE"
printf '%s' "$GHCR_TOKEN" | docker login ghcr.io -u "$GHCR_USER" --password-stdin >/dev/null ||
  { log "GHCR login failed - nothing changed"; exit 1; }
unset GHCR_TOKEN
pull_ok=0
APP_IMAGE="$NEW_IMAGE" docker compose pull -q app && pull_ok=1
docker logout ghcr.io >/dev/null 2>&1 || true
[ "$pull_ok" = 1 ] || { log "pull failed - nothing changed"; exit 1; }

# .env is read by docker compose itself, so restarts and reboots keep this image.
echo "APP_IMAGE=$NEW_IMAGE" > .env
log "starting $SHORT"
docker compose up -d app || log "docker compose up failed"

# ── Health check: app directly, then through nginx (HTTPS + proxy) ───────────
healthy() {
  curl -fsS -o /dev/null -m 5 http://127.0.0.1:3000/robots.txt &&
  curl -fsS -o /dev/null -m 5 http://127.0.0.1:3000/fi &&
  curl -fsS -o /dev/null -m 5 --resolve scandicdigital.fi:443:127.0.0.1 https://scandicdigital.fi/fi
}
waited=0
until healthy 2>/dev/null; do
  waited=$((waited + 5))
  if [ "$waited" -ge "$HEALTH_TIMEOUT" ]; then
    # App logs can contain visitors' form data, so they stay on the server, not in the CI log.
    failure_log="backups/deploy-failure-$STAMP.log"
    docker compose logs --tail 100 app > "$failure_log" 2>&1 || true
    ls -1t backups/deploy-failure-*.log 2>/dev/null | tail -n +$((KEEP_FAILURE_LOGS + 1)) | xargs -r rm -f
    log "health check FAILED after ${HEALTH_TIMEOUT}s - app logs saved on the server: $APP_DIR/$failure_log"
    if [ -n "$PREV_IMAGE_ID" ]; then
      log "rolling back to the previous image"
      echo "APP_IMAGE=$IMAGE:rollback" > .env
      docker compose up -d app
      log "rolled back. Database backup from before this deploy: $APP_DIR/backups/$BACKUP"
    fi
    exit 1
  fi
  sleep 5
done

log "healthy after ~${waited}s - deployed $NEW_IMAGE"

# Images are pulled by digest (untagged), so the running one and :rollback are the only ones in
# use; prune removes the older untagged ones to keep the disk free.
docker image prune -f >/dev/null 2>&1 || true
