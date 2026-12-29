import { IsString, IsNumber, IsOptional, IsEnum, Min, IsUUID } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateDonationDto {
  @ApiPropertyOptional({ example: 'John Doe' })
  @IsString()
  donorName: string;

  @ApiPropertyOptional({ example: 'john@example.com' })
  @IsString()
  donorEmail: string;

  @ApiPropertyOptional({ example: 100 })
  @IsNumber()
  @Min(1)
  amount: number;

  @ApiPropertyOptional({ example: 'USD' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  projectId?: string;

  @ApiPropertyOptional({ example: 'credit_card' })
  @IsString()
  paymentMethod: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  message?: string;
}

export class UpdateDonationDto {
  @ApiPropertyOptional({ enum: ['pending', 'completed', 'failed', 'refunded'] })
  @IsOptional()
  @IsEnum(['pending', 'completed', 'failed', 'refunded'])
  status?: 'pending' | 'completed' | 'failed' | 'refunded';

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  transactionId?: string;
}