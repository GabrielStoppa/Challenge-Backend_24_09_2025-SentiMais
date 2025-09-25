import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCheckinDto } from './dto/create-checkin.dto';
import { UpdateCheckinDto } from './dto/update-checkin.dto';

@Injectable()
export class CheckinsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateCheckinDto) {
    return this.prisma.checkIn.create({
      data: {
        userId: data.userId,
        emotion: data.emotion,
        date: new Date(data.date),
        note: data.note,
      },
    });
  }

  async findAllByUser(userId: string) {
    return this.prisma.checkIn.findMany({ where: { userId }, orderBy: { date: 'desc' } });
  }

  async findOne(id: string) {
    const item = await this.prisma.checkIn.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Check-in not found');
    return item;
  }

  async update(id: string, data: UpdateCheckinDto) {
    return this.prisma.checkIn.update({
      where: { id },
      data: {
        emotion: data.emotion,
        date: data.date ? new Date(data.date) : undefined,
        note: data.note,
      },
    });
  }

  async remove(id: string) {
    return this.prisma.checkIn.delete({ where: { id } });
  }
}


