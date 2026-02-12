import { Module } from '@nestjs/common';
import { CrudModule } from '@uecsio/nestjs-crud-module';
import { Page } from './entities/page.entity';
import { CreatePageDto } from './dto/create-page.dto';
import { UpdatePageDto } from './dto/update-page.dto';
import { PAGE_PATH } from './consts';

@Module({
  imports: [
    CrudModule.register({
      entity: Page,
      path: PAGE_PATH,
      createDto: CreatePageDto,
      updateDto: UpdatePageDto,
    }),
  ],
})
export class PagesModule { }
