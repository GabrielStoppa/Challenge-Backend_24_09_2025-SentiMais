import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExerciseDto } from './dto/create-exercise.dto';
import { UpdateExerciseDto } from './dto/update-exercise.dto';

@Injectable()
export class ExercisesService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateExerciseDto) {
    return this.prisma.exercise.create({ data });
  }

  findAll() {
    return this.prisma.exercise.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async findOne(id: string) {
    const item = await this.prisma.exercise.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Exercise not found');
    return item;
  }

  update(id: string, data: UpdateExerciseDto) {
    return this.prisma.exercise.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.exercise.delete({ where: { id } });
  }
}


