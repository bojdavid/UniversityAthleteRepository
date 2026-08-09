import { Injectable, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserRepository } from '../../users/repositories/user.repository';
import { PasswordResetRepository } from '../repositories/password-reset.repository';
import { LoginDto } from '../dto/login.dto';
import { ForgotPasswordDto } from '../dto/forgot-password.dto';
import { ResetPasswordDto } from '../dto/reset-password.dto';
import { UserRole } from '../../common/entities/base.entity';
import { CaptainHistory } from '../../athletes/entities/captain-history.entity';
import * as crypto from 'crypto';
import { Resend } from 'resend';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
    private readonly resend: Resend;

    constructor(
        private readonly userRepository: UserRepository,
        private readonly passwordResetRepository: PasswordResetRepository,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) { 
        this.resend = new Resend(this.configService.get<string>('RESEND_API_KEY') || 're_123');
    }

    async login(dto: LoginDto) {
        const repo = this.userRepository.getRepository();
        const user = await repo.findOne({
            where: { email: dto.email },
            relations: { athleteProfile: true, coachProfile: true, adminProfile: true },
        });
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        let isCaptain = false;
        if (user.role === UserRole.ATHLETE) {
            const count = await repo.manager.count(CaptainHistory, {
                where: {
                    athleteProfile: { user: { id: user.id } },
                    isCurrent: true,
                },
            });
            isCaptain = count > 0;
        }

        const payload = { sub: user.id, email: user.email, role: user.role, isCaptain };

        return {
            accessToken: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                isCaptain,
                athleteProfileId: user.athleteProfile?.id ?? null,
                coachProfileId: user.coachProfile?.id ?? null,
                adminProfileId: user.adminProfile?.id ?? null,
                profileImageUrl: user.profileImageUrl ?? null,
            }
        };
    }

    async getMe(userId: string) {
        const user = await this.userRepository.findById(userId);
        if (!user) throw new NotFoundException('User not found');
        return {
            id: user.id,
            email: user.email,
            role: user.role,
            accountStatus: user.accountStatus,
            profileImageUrl: user.profileImageUrl ?? null,
        };
    }

    async refresh(userId: string) {
        const user = await this.userRepository.findById(userId);
        if (!user) throw new NotFoundException('User not found');

        const repo = this.userRepository.getRepository();
        let isCaptain = false;
        if (user.role === UserRole.ATHLETE) {
            const count = await repo.manager.count(CaptainHistory, {
                where: {
                    athleteProfile: { user: { id: user.id } },
                    isCurrent: true,
                },
            });
            isCaptain = count > 0;
        }

        const payload = { sub: user.id, email: user.email, role: user.role, isCaptain };

        return {
            accessToken: this.jwtService.sign(payload),
        };
    }

    async logout(userId: string) {
        // In a stateless JWT implementation, logout is handled client-side by destroying the token.
        // We can just return success here. If token blacklisting was required, we would implement it here.
        return { message: 'Successfully logged out' };
    }

    async forgotPassword(dto: ForgotPasswordDto) {
        const userRepo = this.userRepository.getRepository();
        const user = await userRepo.findOne({ where: { email: dto.email } });
        
        // Always return success to prevent email enumeration
        if (!user) {
            return { message: 'If an account with that email exists, a password reset link has been sent.' };
        }

        const plainToken = crypto.randomBytes(32).toString('hex');
        const hashedToken = crypto.createHash('sha256').update(plainToken).digest('hex');
        
        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + 1);

        const resetRepo = this.passwordResetRepository.getRepository();
        const resetRecord = resetRepo.create({
            user,
            hashedToken,
            expiresAt,
        });
        await resetRepo.save(resetRecord);

        const resetLink = `http://localhost:5173/reset-password?token=${plainToken}`;
        
        try {
            await this.resend.emails.send({
                from: 'AthleteRepo <onboarding@resend.dev>',
                to: [user.email],
                subject: 'Password Reset Request',
                html: `<p>You requested a password reset.</p><p>Click <a href="${resetLink}">here</a> to reset your password. This link expires in 1 hour.</p>`,
            });
        } catch (error) {
            console.error('Failed to send email with Resend:', error);
            // Optionally throw an error here, but for now we'll just log it.
        }

        return { message: 'If an account with that email exists, a password reset link has been sent.', resetToken: plainToken };
    }

    async resetPassword(dto: ResetPasswordDto) {
        const resetRepo = this.passwordResetRepository.getRepository();
        
        // Find all resets, since we need to compare the plaintext token with hashed tokens
        // This could be optimized if we just saved the token as a SHA-256 hash instead of bcrypt,
        // but since it's using bcrypt in the DB, we have to find valid tokens or change the schema.
        // Wait, the repository already has findValidByHashedToken, but that's for Exact matches.
        // If it's bcrypt hashed, we can't look it up by the plaintext token.
        // Oh wait, findByHashedToken expects the EXACT hashed token, but it's bcrypt hashed so every hash is unique.
        // To fix this without fetching all resets: we should use crypto.createHash('sha256') for the token instead of bcrypt.
        // Let's use crypto hash for the lookup.
        const hashedToken = crypto.createHash('sha256').update(dto.token).digest('hex');
        
        const resetRecord = await this.passwordResetRepository.findValidByHashedToken(hashedToken, ['user']);
        if (!resetRecord) {
            throw new UnauthorizedException('Invalid or expired password reset token.');
        }

        const userRepo = this.userRepository.getRepository();
        const user = resetRecord.user;
        user.passwordHash = await bcrypt.hash(dto.newPassword, 10);
        await userRepo.save(user);

        resetRecord.usedAt = new Date();
        await resetRepo.save(resetRecord);

        return { message: 'Password has been reset successfully.' };
    }
}
