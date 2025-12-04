import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // List all users
  findAll() {
    return this.prisma.user.findMany({
      select: { id: true, email: true, name: true } // Don't return passwords!
    });
  }

  findOne(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  // We don't need create() here because AuthService handles Registration
}