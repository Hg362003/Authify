/**
 * Quick seed script to create an admin user.
 * Usage:
 *   node src/seed/admin.seed.js
 *
 * Make sure you set DATABASE_URL and BCRYPT_SALT_ROUNDS env vars.
 */

const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function run() {
  try {
    const name = 'Admin';
    const email = 'admin@authify.local';
    const password = 'AdminPass123'; // change in prod
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '12', 10);

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      console.log('Admin user already exists:', existing.email);
      return process.exit(0);
    }

    const passwordHash = await bcrypt.hash(password, saltRounds);
    const user = await prisma.user.create({
      data: { name, email, passwordHash, role: 'ADMIN' }
    });

    console.log('Admin user created:', { id: user.id, email: user.email, password });
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();


