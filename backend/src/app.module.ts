import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AthletesModule } from './athletes/athletes.module';
import { CoachesModule } from './coaches/coaches.module';
import { UsersModule } from './users/users.module';
import { DocumentsModule } from './documents/documents.module';
import { SportsModule } from './sports/sports.module';
import { CompetitionsModule } from './competitions/competitions.module';
import { RegistrationFormsModule } from './registration-forms/registration-forms.module';
import { FacultiesModule } from './faculties/faculties.module';
import { DepartmentsModule } from './departments/departments.module';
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
        autoLoadEntities: true, 
        synchronize: false, // Disabled for production safety. Use migrations!
      }),
    }),
    UsersModule,
    AthletesModule,
    CoachesModule,
    DocumentsModule,
    SportsModule,
    CompetitionsModule,
    RegistrationFormsModule,
    FacultiesModule,
    DepartmentsModule,
  ],
})
export class AppModule { }