import { IsString, IsOptional, IsNumber, IsDateString, IsUrl } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePageDto {
  @ApiProperty({
    description: 'The title of the page',
    example: 'Welcome to Our Website',
    maxLength: 255,
  })
  @IsString()
  title: string;

  @ApiProperty({
    description: 'The URL of the page',
    example: 'https://example.com/welcome',
    maxLength: 255,
  })
  @IsString()
  @IsUrl()
  url: string;

  @ApiProperty({
    description: 'The main content of the page',
    example: 'Welcome to our amazing website! We provide the best services...',
  })
  @IsString()
  content: string;

  @ApiPropertyOptional({
    description: 'SEO meta title for the page',
    example: 'Welcome Page - Best Services',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  metaTitle?: string;

  @ApiPropertyOptional({
    description: 'SEO meta keywords for the page',
    example: 'welcome, services, website',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  metaKeywords?: string;

  @ApiPropertyOptional({
    description: 'SEO meta description for the page',
    example: 'Welcome to our website where you can find the best services...',
  })
  @IsOptional()
  @IsString()
  metaDescription?: string;

  @ApiProperty({
    description: 'Page status (1: active, 0: inactive, 2: draft)',
    example: 1,
    minimum: 0,
    maximum: 2,
  })
  @IsNumber()
  status: number;

  @ApiPropertyOptional({
    description: 'Date when the page becomes active',
    example: '2024-01-01T00:00:00.000Z',
  })
  @IsOptional()
  @IsDateString()
  activateFrom?: Date;

  @ApiPropertyOptional({
    description: 'Date when the page becomes inactive',
    example: '2024-12-31T23:59:59.999Z',
  })
  @IsOptional()
  @IsDateString()
  activateTo?: Date;
}
