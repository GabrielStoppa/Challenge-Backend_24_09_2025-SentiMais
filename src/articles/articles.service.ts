import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@Injectable()
export class ArticlesService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateArticleDto) {
    return this.prisma.article.create({ data });
  }

  findAll() {
    return this.prisma.article.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async findOne(id: string) {
    const item = await this.prisma.article.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Article not found');
    return item;
  }

  update(id: string, data: UpdateArticleDto) {
    return this.prisma.article.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.article.delete({ where: { id } });
  }
}


