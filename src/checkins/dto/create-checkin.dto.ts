export class CreateCheckinDto {
  userId: string; // ObjectId string
  emotion: 'HAPPY' | 'SAD' | 'CALM' | 'ANXIOUS' | 'STRESSED' | 'ANGRY' | 'NEUTRAL' | 'OTHER';
  date: string; // ISO date string
  note?: string;
}


