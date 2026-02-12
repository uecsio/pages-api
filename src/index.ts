// Main package exports
export * from './pages.module';
export * from './dto/create-page.dto';
export * from './dto/update-page.dto';
export * from './entities/page.entity';
export * from './consts';

// Migration exports
export * from './migrations/migration.config';

// Re-export commonly used types
export { Page } from './entities/page.entity';
export { CreatePageDto } from './dto/create-page.dto';
export { UpdatePageDto } from './dto/update-page.dto';
export { PagesModule } from './pages.module';
