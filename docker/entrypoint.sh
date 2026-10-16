#!/bin/sh
set -e

# Create or update the SQLite schema on the /app/data volume.
# `db push` refuses changes that would lose data, so the container stops here
# instead of silently dropping columns; back up the database and resolve it by hand.
prisma db push --skip-generate --schema ./prisma/schema.prisma

exec node server.js
