import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSupportDto } from './dto/create-support.dto';
import { UpdateSupportDto } from './dto/update-support.dto';

@Injectable()
export class SupportService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateSupportDto) {
    return this.prisma.supportRequest.create({ data });
  }

  listByUser(userId: string) {
    return this.prisma.supportRequest.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  }

  async findOne(id: string) {
    const item = await this.prisma.supportRequest.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Support request not found');
    return item;
  }

  update(id: string, data: UpdateSupportDto) {
    return this.prisma.supportRequest.update({ where: { id }, data });
  }
}


