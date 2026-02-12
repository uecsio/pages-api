# @uecsio/pages-api

A reusable NestJS Pages module for content management, built on top of [@uecsio/nestjs-crud-module](https://www.npmjs.com/package/@uecsio/nestjs-crud-module).

## 🚀 Features

- **Full CRUD Operations**: Create, Read, Update, Delete pages
- **TypeORM Integration**: Built-in database support
- **Validation**: Class-validator integration for DTOs
- **Swagger Documentation**: Auto-generated API documentation
- **Automatic Discovery**: seamless integration with `@uecsio` ecosystem

## 📦 Installation

```bash
npm install @uecsio/pages-api
```

## 🔧 Dependencies

This package requires the following peer dependencies:

```bash
npm install @nestjs/common @nestjs/typeorm typeorm class-validator class-transformer @uecsio/nestjs-crud-module
```

## 📖 Usage

### Import the Module

Simply import `PagesModule` into your root `AppModule`. The module is self-configuring.

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PagesModule } from '@uecsio/pages-api';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      // ... your database config
      autoLoadEntities: true,
    }),
    PagesModule,
  ],
})
export class AppModule {}
```

## 🔌 API Endpoints

The module automatically exposes the following REST endpoints under `/pages`:

- `GET /pages` - List pages (supports pagination, filtering, sorting)
- `GET /pages/:id` - Get a specific page
- `POST /pages` - Create a new page
- `PATCH /pages/:id` - Update a page
- `DELETE /pages/:id` - Delete a page

## 🗄️ Database Migrations

The package includes database migrations that can be automatically discovered.

### Automatic Discovery

```typescript
import { PagesModule } from '@uecsio/pages-api';
// ... imports

@Module({
  imports: [
    TypeOrmModule.forRoot({
      // ... config
      // Entities and migrations are automatically loaded if you use auto-discovery
      // or you can import them from PagesModule metadata if needed
    }),
    PagesModule,
  ],
})
export class AppModule {}
```

### Manual Configuration

If you need to manually configure migrations:

```typescript
import { PagesMigrationConfig } from '@uecsio/pages-api';

// Use PagesMigrationConfig.entities and PagesMigrationConfig.migrations
// in your TypeORM configuration.
```

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
