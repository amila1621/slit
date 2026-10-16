import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

// One-off script to rotate the admin password.
// Usage:  ADMIN_NEW_PASSWORD='<strong-password>' npx tsx scripts/rotate-admin-password.ts
// Optionally override the target account with ADMIN_EMAIL (defaults to admin@connect.fi).

const prisma = new PrismaClient();

async function main() {
  const newPassword = process.env.ADMIN_NEW_PASSWORD;
  const email = process.env.ADMIN_EMAIL || 'admin@connect.fi';

  if (!newPassword) {
    throw new Error(
      'ADMIN_NEW_PASSWORD environment variable is not set. Refusing to rotate to an empty password.'
    );
  }
  if (newPassword.length < 12) {
    throw new Error('ADMIN_NEW_PASSWORD must be at least 12 characters.');
  }

  const hashedPassword = await bcrypt.hash(newPassword, 12);

  const updated = await prisma.user.update({
    where: { email },
    data: { password: hashedPassword },
  });

  console.log(`🔑 Rotated password for ${updated.email} (role: ${updated.role})`);
}

main()
  .catch((e) => {
    console.error('Password rotation failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
