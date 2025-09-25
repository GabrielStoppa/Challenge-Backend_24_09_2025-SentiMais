import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTemplateDto } from './dto/create-template.dto';
import { CreateQuestionDto } from './dto/create-question.dto';
import { CreateSubmissionDto } from './dto/create-submission.dto';
import { AnswerDto } from './dto/answer.dto';

@Injectable()
export class AssessmentsService {
  constructor(private readonly prisma: PrismaService) {}

  createTemplate(data: CreateTemplateDto) {
    return this.prisma.assessmentTemplate.create({ data });
  }

  listTemplates() {
    return this.prisma.assessmentTemplate.findMany({ orderBy: { createdAt: 'desc' } });
  }

  addQuestion(data: CreateQuestionDto) {
    return this.prisma.assessmentQuestion.create({ data });
  }

  createSubmission(data: CreateSubmissionDto) {
    return this.prisma.assessmentSubmission.create({ data });
  }

  async answer(submissionId: string, answers: AnswerDto[]) {
    const submission = await this.prisma.assessmentSubmission.findUnique({ where: { id: submissionId } });
    if (!submission) throw new NotFoundException('Submission not found');
    await this.prisma.$transaction(
      answers.map((a) =>
        this.prisma.assessmentResponse.create({ data: { submissionId, questionId: a.questionId, value: a.value, note: a.note } }),
      ),
    );
    return { ok: true };
  }

  async finalize(submissionId: string, totalScore: number, classification?: string) {
    return this.prisma.assessmentSubmission.update({
      where: { id: submissionId },
      data: { completedAt: new Date(), totalScore, classification },
    });
  }
}


