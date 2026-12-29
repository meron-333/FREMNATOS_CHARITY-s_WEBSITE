import { IsString, IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateContactSubmissionDto {
  @ApiProperty({ example: 'John Doe' })
  @IsNotEmpty()
  @IsString()
  fullName: string;

  @ApiProperty({ example: '+1234567890' })
  @IsNotEmpty()
  @IsString()
  phoneNumber: string;

  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  email: string;

  @ApiPropertyOptional({ example: 'volunteer' })
  @IsString()
  involvedMethod?: string;

  @ApiPropertyOptional({ example: 'teacher' })
  @IsString()
  volunteerRole?: string;

  @ApiPropertyOptional({ example: 'I want to volunteer' })
  @IsString()
  subject?: string;
}
