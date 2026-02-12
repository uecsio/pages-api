import { Page } from '../entities/page.entity';
import { CreatePageTable1704067200000 } from './1704067200000-CreatePageTable';

/**
 * Migration configuration for the Pages module
 * This provides the migrations and entities for external TypeORM usage
 */
export const PagesMigrationConfig = {
  entities: [Page],
  migrations: [CreatePageTable1704067200000],
  migrationsTableName: 'migrations', // Use standard migration table
};

/**
 * Export individual migrations for external use
 */
export { CreatePageTable1704067200000 };

/**
 * Export the Page entity for external use
 */
export { Page };
