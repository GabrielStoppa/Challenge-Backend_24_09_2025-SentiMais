import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { CheckinsModule } from './checkins/checkins.module';
import { ArticlesModule } from './articles/articles.module';
import { ExercisesModule } from './exercises/exercises.module';
import { AssessmentsModule } from './assessments/assessments.module';
import { SupportModule } from './support/support.module';

@Module({
  imports: [PrismaModule, UsersModule, CheckinsModule, ArticlesModule, ExercisesModule, AssessmentsModule, SupportModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
