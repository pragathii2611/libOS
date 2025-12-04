import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, Request } from '@nestjs/common';
import { BooksService } from './books.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(@Body() createBookDto: any) {
    return this.booksService.create(createBookDto);
  }

  @Get()
  findAll(@Query() query: any) {
    return this.booksService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.booksService.findOne(+id);
  }

  @Patch(':id/borrow')
  @UseGuards(AuthGuard('jwt'))
  borrow(@Param('id') id: string, @Request() req) {
    return this.booksService.borrow(+id, req.user.userId);
  }

  @Patch(':id/return')
  @UseGuards(AuthGuard('jwt'))
  returnBook(@Param('id') id: string) {
    return this.booksService.return(+id);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  remove(@Param('id') id: string) {
    return this.booksService.delete(+id);
  }
}