import { Injectable, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserRepository } from '../../users/repositories/user.repository';
import { LoginDto } from '../dto/login.dto';
import { UserRole } from '../../common/entities/base.entity';
import { CaptainHistory } from '../../athletes/entities/captain-history.entity';

@Injectable()
export class AuthService {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly jwtService: JwtService,
    ) { }

    async login(dto: LoginDto) {
        const repo = this.userRepository.getRepository();
        const user = await repo.findOne({ where: { email: dto.email } });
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
}
