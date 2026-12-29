import { IsString, IsNumber, IsOptional, IsEnum, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { slugify } from '../../common/utils/slugify';

export class CreateProjectDto {
  @ApiProperty({ example: 'New Building Construction' })
  @IsString()
  title: string;

  @ApiPropertyOptional({ example: 'new-building-construction' })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiProperty({ example: 'Building a new facility to expand our capacity' })
  @IsString()
  description: string;

  @ApiProperty({ example: 500000 })
  @IsNumber()
  @Min(0)
  targetAmount: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiPropertyOptional({ enum: ['active', 'completed', 'paused'] })
  @IsOptional()
  @IsEnum(['active', 'completed', 'paused'])
  status?: 'active' | 'completed' | 'paused';

  @ApiPropertyOptional({ example: 'Infrastructure' })
  @IsOptional()
  @IsString()
  category?: string;
}

export class UpdateProjectDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  targetAmount?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  raisedAmount?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiPropertyOptional({ enum: ['active', 'completed', 'paused'] })
  @IsOptional()
  @IsEnum(['active', 'completed', 'paused'])
  status?: 'active' | 'completed' | 'paused';

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  category?: string;
}