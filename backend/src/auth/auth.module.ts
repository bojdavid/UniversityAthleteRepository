import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserSession } from './entities/user-session.entity';
import { EmailVerification } from './entities/email-verification.entity';
import { PasswordReset } from './entities/password-reset.entity';
import { AuthService } from './services/auth.service';
import { AuthController } from './controllers/auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { PasswordResetRepository } from './repositories/password-reset.repository';
import { UsersModule } from '../users/users.module';
import { CoachesModule } from '../coaches/coaches.module';
import { AthletesModule } from '../athletes/athletes.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([UserSession, EmailVerification, PasswordReset]),
        UsersModule,
        CoachesModule,
        AthletesModule,
        PassportModule.register({ defaultStrategy: 'jwt' }),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                secret: configService.getOrThrow<string>('JWT_SECRET'),
                signOptions: { expiresIn: (configService.get<string>('JWT_EXPIRY') || '7d') as any },
            }),
        }),
    ],
    controllers: [AuthController],
    providers: [AuthService, JwtStrategy, PasswordResetRepository],
    exports: [AuthService, JwtStrategy, PassportModule, JwtModule, PasswordResetRepository],
})
export class AuthModule {}
