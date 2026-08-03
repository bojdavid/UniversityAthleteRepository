import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
  imports: [
    // Load .env globally — every module can now inject ConfigService
    ConfigModule.forRoot({ isGlobal: true }),
    // Async setup — waits for ConfigService before connecting
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        type: 'postgres',
        host: cfg.get('DB_HOST'),
        port: cfg.get<number>('DB_PORT'),
        username: cfg.get('DB_USER'),
        password: cfg.get('DB_PASS'),
        database: cfg.get('DB_NAME'),
        autoLoadEntities: true, // picks up entities registered in feature modules
        synchronize: true, // AUTO-CREATES tables in dev — disable in prod!
      }),
    }),
  ],
})
export class AppModule { }