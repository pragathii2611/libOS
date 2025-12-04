import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // 1. Create a Test User
  const password = await bcrypt.hash('password123', 10);
  await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      password,
      name: 'Test User',
    },
  });

  // 2. Create Authors
  const author1 = await prisma.author.create({
    data: { name: 'J.K. Rowling', bio: 'British author' },
  });

  // 3. Create Books
  await prisma.book.create({
    data: {
      title: 'Harry Potter and the Philosophers Stone',
      isbn: '978-0747532699',
      authorId: author1.id,
      isAvailable: true,
    },
  });

  await prisma.book.create({
    data: {
      title: 'Harry Potter and the Chamber of Secrets',
      isbn: '978-0747538493',
      authorId: author1.id,
      isAvailable: true,
    },
  });

  console.log('Seeding completed!');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());