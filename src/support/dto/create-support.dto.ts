export class CreateSupportDto {
  userId: string;
  type: 'CONTACT' | 'SUPPORT';
  message?: string;
}


