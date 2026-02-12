import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity()
export class Page {
  @ApiProperty({
    description: 'The unique identifier of the page',
    example: 1,
    readOnly: true,
  })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    description: 'The title of the page',
    example: 'Welcome to Our Website',
    maxLength: 255,
  })
  @Column({ length: 255 })
  title: string;

  @ApiProperty({
    description: 'The URL of the page',
    example: 'https://example.com/welcome',
    maxLength: 255,
  })
  @Column({ length: 255 })
  url: string;

  @ApiProperty({
    description: 'The main content of the page',
    example: 'Welcome to our amazing website! We provide the best services...',
  })
  @Column()
  content: string;

  @ApiPropertyOptional({
    description: 'SEO meta title for the page',
    example: 'Welcome Page - Best Services',
    maxLength: 255,
  })
  @Column({ nullable: true, length: 255 })
  metaTitle: string;

  @ApiPropertyOptional({
    description: 'SEO meta keywords for the page',
    example: 'welcome, services, website',
    maxLength: 255,
  })
  @Column({ nullable: true, length: 255 })
  metaKeywords: string;

  @ApiPropertyOptional({
    description: 'SEO meta description for the page',
    example: 'Welcome to our website where you can find the best services...',
  })
  @Column({ nullable: true })
  metaDescription: string;

  @ApiProperty({
    description: 'Page status (1: active, 0: inactive, 2: draft)',
    example: 1,
    minimum: 0,
    maximum: 2,
  })
  @Column()
  status: number;

  @ApiPropertyOptional({
    description: 'Date when the page becomes active',
    example: '2024-01-01T00:00:00.000Z',
  })
  @Column({ nullable: true })
  activateFrom: Date;

  @ApiPropertyOptional({
    description: 'Date when the page becomes inactive',
    example: '2024-12-31T23:59:59.999Z',
  })
  @Column({ nullable: true })
  activateTo: Date;

  @ApiProperty({
    description: 'Date when the page was created',
    example: '2024-01-01T00:00:00.000Z',
    readOnly: true,
  })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({
    description: 'Date when the page was last updated',
    example: '2024-01-01T00:00:00.000Z',
    readOnly: true,
  })
  @UpdateDateColumn()
  updatedAt: Date;
}
