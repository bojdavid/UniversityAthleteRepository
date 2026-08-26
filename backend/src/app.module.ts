import { Module } from '@nestjs/common';
import { APP_GUARD, APP_INTERCEPTOR, Reflector } from '@nestjs/core';
import { ClassSerializerInterceptor } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AthletesModule } from './athletes/athletes.module';
import { CoachesModule } from './coaches/coaches.module';
import { UsersModule } from './users/users.module';
import { DocumentsModule } from './documents/documents.module';
import { SportsModule } from './sports/sports.module';
import { CompetitionsModule } from './competitions/competitions.module';
import { AchievementsModule } from './achievements/achievements.module';
import { AuthModule } from './auth/auth.module';
import { RegistrationFormsModule } from './registration-forms/registration-forms.module';
import { AcademicsModule } from './academics/academics.module';
import { AuditModule } from './audit/audit.module';
import { SettingsModule } from './settings/settings.module';
import { FacultiesModule } from './faculties/faculties.module';
import { DepartmentsModule } from './departments/departments.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { LandingPageModule } from './landing-page/landing-page.module';

@Module({
  imports: [
    // Load .env globally — every module can now inject ConfigService
    ConfigModule.forRoot({ isGlobal: true }),
    // Async setup — waits for ConfigService before connecting
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        type: 'postgres',
        url: cfg.get('DB_URI'),
        //host: cfg.get('DB_HOST'),
        //port: cfg.get<number>('DB_PORT'),
        //username: cfg.get('DB_USER'),
        //password: cfg.get('DB_PASS'),
        //database: cfg.get('DB_NAME'),
        autoLoadEntities: true,
        synchronize: cfg.get('DB_SYNC') === 'true' || cfg.get('NODE_ENV') !== 'production', // Auto-creates tables on new databases in dev
      }),
    }),
    UsersModule,
    AthletesModule,
    CoachesModule,
    DocumentsModule,
    SportsModule,
    CompetitionsModule,
    AchievementsModule,
    AuthModule,
    RegistrationFormsModule,
    AcademicsModule,
    AuditModule,
    SettingsModule,
    FacultiesModule,
    DepartmentsModule,
    CloudinaryModule,
    LandingPageModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ClassSerializerInterceptor,
    },
    Reflector,
  ],
})
export class AppModule { }