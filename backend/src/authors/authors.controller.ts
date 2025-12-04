import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { AuthorsService } from './authors.service';
import { Public } from '../auth/public.decorator';

@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  @Post()
  create(@Body() createAuthorDto: any) {
    return this.authorsService.create(createAuthorDto);
  }

  @Get()
  @Public()
  findAll() {
    return this.authorsService.findAll();
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authorsService.delete(+id);
  }
}