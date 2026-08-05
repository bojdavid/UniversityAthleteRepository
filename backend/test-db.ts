import { DataSource } from 'typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './src/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  console.log("App Module created successfully!");
  process.exit(0);
}
bootstrap().catch(err => {
  console.error("App Module creation failed:", err);
  process.exit(1);
});
