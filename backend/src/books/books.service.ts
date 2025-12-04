import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.book.create({ data });
  }

  async findAll(query: any) {
    const { search, authorId } = query;
    return this.prisma.book.findMany({
      where: {
        title: search ? { contains: search } : undefined,
        authorId: authorId ? Number(authorId) : undefined,
      },
      include: { author: true, borrowedBy: true },
    });
  }

  async findOne(id: number) {
    return this.prisma.book.findUnique({ where: { id }, include: { author: true } });
  }

  async borrow(bookId: number, userId: number) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book) throw new NotFoundException('Book not found');
    if (!book.isAvailable) throw new BadRequestException('Book already borrowed');

    return this.prisma.book.update({
      where: { id: bookId },
      data: { isAvailable: false, borrowedById: userId },
    });
  }

  async return(bookId: number) {
    return this.prisma.book.update({
      where: { id: bookId },
      data: { isAvailable: true, borrowedById: null },
    });
  }

  async delete(id: number) {
    return this.prisma.book.delete({ where: { id } });
  }
}