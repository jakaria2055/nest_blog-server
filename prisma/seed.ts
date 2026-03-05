import { PrismaClient } from '../generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';
import 'dotenv/config';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Create users
  const password = await bcrypt.hash('Password123', 10);

  const user1 = await prisma.user.create({
    data: {
      email: 'john@example.com',
      username: 'john_doe',
      password,
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'jane@example.com',
      username: 'jane_smith',
      password,
    },
  });

  // Create blogs
  const blog1 = await prisma.blog.create({
    data: {
      title: 'Getting Started with NestJS',
      content:
        'NestJS is a progressive Node.js framework for building efficient and scalable server-side applications...',
      authorId: user1.id,
    },
  });

  const blog2 = await prisma.blog.create({
    data: {
      title: 'Understanding JWT Authentication',
      content:
        'JSON Web Tokens are an open standard for securely transmitting information between parties...',
      authorId: user2.id,
    },
  });

  // Create comments
  await prisma.comment.createMany({
    data: [
      {
        content: 'Great article! Very helpful.',
        blogId: blog1.id,
        authorId: user2.id,
      },
      {
        content: 'Thanks for sharing this!',
        blogId: blog1.id,
        authorId: user1.id,
      },
      {
        content: 'This explained JWT perfectly.',
        blogId: blog2.id,
        authorId: user1.id,
      },
    ],
  });

  console.log('Seed data created successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
