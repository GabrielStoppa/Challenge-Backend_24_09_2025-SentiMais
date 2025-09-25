export class CreateQuestionDto {
  templateId: string;
  order: number;
  text: string;
  scaleMin?: number;
  scaleMax?: number;
}


