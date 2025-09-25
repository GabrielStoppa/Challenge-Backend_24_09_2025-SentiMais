export class UpdateArticleDto {
  title?: string;
  description?: string;
  tag?: 'Burnout' | 'Anxiety' | 'Stress' | 'Wellness' | 'Other';
  readingTimeMinutes?: number;
  url?: string;
}


