import { IsEnum, IsMongoId, IsNumber } from '@nestjs/class-validator';

export class CreatePaymentDto {
  @IsMongoId()
  userId: string;

  @IsMongoId()
  packageId: string;

  @IsNumber()
  amount: number;

  @IsEnum(['pending', 'completed', 'failed'])
  status: 'pending' | 'completed' | 'failed';

  @IsEnum(['credit_card', 'paypal', 'bank_transfer'])
  method: 'credit_card' | 'paypal' | 'bank_transfer';
}

export class UpdatePaymentDto {
  @IsEnum(['pending', 'completed', 'failed'])
  status: 'pending' | 'completed' | 'failed';
}
