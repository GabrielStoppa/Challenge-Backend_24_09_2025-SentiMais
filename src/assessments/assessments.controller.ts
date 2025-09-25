import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AssessmentsService } from './assessments.service';
import { CreateTemplateDto } from './dto/create-template.dto';
import { CreateQuestionDto } from './dto/create-question.dto';
import { CreateSubmissionDto } from './dto/create-submission.dto';
import { AnswerDto } from './dto/answer.dto';

@Controller('assessments')
export class AssessmentsController {
  constructor(private readonly service: AssessmentsService) {}

  @Post('templates')
  createTemplate(@Body() body: CreateTemplateDto) {
    return this.service.createTemplate(body);
  }

  @Get('templates')
  listTemplates() {
    return this.service.listTemplates();
  }

  @Post('questions')
  addQuestion(@Body() body: CreateQuestionDto) {
    return this.service.addQuestion(body);
  }

  @Post('submissions')
  createSubmission(@Body() body: CreateSubmissionDto) {
    return this.service.createSubmission(body);
  }

  @Post('submissions/:id/answers')
  answer(@Param('id') id: string, @Body() body: { answers: AnswerDto[] }) {
    return this.service.answer(id, body.answers);
  }

  @Post('submissions/:id/finalize')
  finalize(
    @Param('id') id: string,
    @Body() body: { totalScore: number; classification?: string },
  ) {
    return this.service.finalize(id, body.totalScore, body.classification);
  }
}


