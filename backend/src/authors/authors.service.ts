import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AuthorsService {
  constructor(private prisma: PrismaService) {}

  create(data: any) {
    return this.prisma.author.create({ data });
  }

  findAll() {
    return this.prisma.author.findMany({ include: { books: true } });
  }

  delete(id: number) {
    return this.prisma.author.delete({ where: { id } });
  }
}