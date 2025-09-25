export class UpdateCheckinDto {
  emotion?: 'HAPPY' | 'SAD' | 'CALM' | 'ANXIOUS' | 'STRESSED' | 'ANGRY' | 'NEUTRAL' | 'OTHER';
  date?: string; // ISO date string
  note?: string;
}


