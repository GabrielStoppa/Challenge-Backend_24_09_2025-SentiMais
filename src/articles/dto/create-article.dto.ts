export class CreateArticleDto {
  title: string;
  description: string;
  tag: 'Burnout' | 'Anxiety' | 'Stress' | 'Wellness' | 'Other';
  readingTimeMinutes: number;
  url?: string;
}


