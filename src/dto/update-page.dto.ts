import { PartialType } from '@nestjs/mapped-types';
import { IsOptional, IsNumber } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreatePageDto } from './create-page.dto';

export class UpdatePageDto extends PartialType(CreatePageDto) {
  @ApiPropertyOptional({
    description: 'The unique identifier of the page',
    example: 1,
    readOnly: true,
  })
  @IsOptional()
  @IsNumber()
  id?: number;
}
