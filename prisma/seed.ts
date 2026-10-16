import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create default admin user
  const seedAdminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!seedAdminPassword) {
    throw new Error(
      'SEED_ADMIN_PASSWORD environment variable is not set. Refusing to seed a default admin user without an explicitly chosen password.'
    );
  }
  const hashedPassword = await bcrypt.hash(seedAdminPassword, 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@connect.fi' },
    update: {},
    create: {
      email: 'admin@connect.fi',
      name: 'Admin User',
      role: 'ADMIN',
      password: hashedPassword,
    },
  });
  
  console.log('👤 Created admin user:', admin.email);
  
  // Create default content types
  const contentTypes = [
    {
      name: 'page',
      description: 'Static pages',
      fields: JSON.stringify({
        title: { type: 'text', required: true },
        content: { type: 'richtext', required: true },
        excerpt: { type: 'textarea', required: false }
      })
    },
    {
      name: 'blog',
      description: 'Blog posts',
      fields: JSON.stringify({
        title: { type: 'text', required: true },
        content: { type: 'richtext', required: true },
        excerpt: { type: 'textarea', required: true },
        publishDate: { type: 'date', required: true },
        tags: { type: 'text', required: false }
      })
    },
    {
      name: 'service',
      description: 'Service offerings',
      fields: JSON.stringify({
        title: { type: 'text', required: true },
        description: { type: 'richtext', required: true },
        price: { type: 'number', required: false },
        features: { type: 'textarea', required: false }
      })
    }
  ];
  
  for (const type of contentTypes) {
    await prisma.contentType.upsert({
      where: { name: type.name },
      update: type,
      create: type,
    });
    console.log('📝 Created content type:', type.name);
  }
  
  console.log('✅ Database seeded successfully!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Error seeding database:', e);
    await prisma.$disconnect();
    process.exit(1);
  });