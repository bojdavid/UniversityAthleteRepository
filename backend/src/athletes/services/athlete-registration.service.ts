import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { AthleteProfileRepository } from '../repositories/athlete-profile.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { AdminProfileRepository } from '../../sports-administrators/repositories/admin-profile.repository';
import { AthleteSportRepository } from '../repositories/athlete-sport.repository';
import { CreateAthleteRequestDto } from '../dto/create-athlete-request.dto';
import { UserRole, AccountStatus, VerificationStatus, AthleteSportStatus } from '../../common/entities/base.entity';
import * as bcrypt from 'bcrypt';
import { AthleteAlreadyExistsException } from '../../common/exceptions/domain.exceptions';

@Injectable()
export class AthleteRegistrationService {
    constructor(
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly userRepository: UserRepository,
        private readonly adminProfileRepository: AdminProfileRepository,
        private readonly athleteSportRepository: AthleteSportRepository,
        private readonly dataSource: DataSource,
    ) {}

    async registerAthlete(dto: CreateAthleteRequestDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const userRepo = this.userRepository.getRepository(manager);
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);

            const existingUser = await userRepo.findOne({ where: { email: dto.user.email } });
            if (existingUser) {
                throw new AthleteAlreadyExistsException(dto.user.email);
            }

            const existingMatric = await athleteRepo.findOne({ where: { matricNumber: dto.profile.matricNumber } });
            if (existingMatric) {
                throw new AthleteAlreadyExistsException(dto.profile.matricNumber);
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(dto.user.passwordHash, salt);

            const user = userRepo.create({
                ...dto.user,
                passwordHash: hashedPassword,
                role: dto.user.role || UserRole.ATHLETE,
                accountStatus: dto.user.accountStatus || AccountStatus.PENDING_VERIFICATION,
            });

            const savedUser = await userRepo.save(user);

            const { facultyId, departmentId, sportIds, ...profileFields } = dto.profile;

            const athleteProfile = athleteRepo.create({
                ...profileFields,
                user: savedUser,
                verificationStatus: VerificationStatus.PENDING,
                faculty: facultyId ? ({ id: facultyId } as any) : null,
                department: departmentId ? ({ id: departmentId } as any) : null,
            });

            await athleteRepo.save(athleteProfile);

            if (dto.profile.sportIds && dto.profile.sportIds.length > 0) {
                const athleteSportRepo = this.athleteSportRepository.getRepository(manager);
                for (const sportId of dto.profile.sportIds) {
                    const assignment = athleteSportRepo.create({
                        athleteProfile: athleteProfile,
                        sport: { id: sportId } as any,
                        isPrimary: false,
                        status: AthleteSportStatus.ACTIVE,
                        joinedAt: new Date(),
                    });
                    await athleteSportRepo.save(assignment);
                }
            }

            (savedUser as any).passwordHash = undefined;
            return savedUser;
        });
    }

    async registerLegacyAthlete(dto: CreateAthleteRequestDto, adminId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const userRepo = this.userRepository.getRepository(manager);
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const adminRepo = this.adminProfileRepository.getRepository(manager);

            const existingUser = await userRepo.findOne({ where: { email: dto.user.email } });
            if (existingUser) {
                throw new AthleteAlreadyExistsException(dto.user.email);
            }

            const existingMatric = await athleteRepo.findOne({ where: { matricNumber: dto.profile.matricNumber } });
            if (existingMatric) {
                throw new AthleteAlreadyExistsException(dto.profile.matricNumber);
            }

            const adminProfile = await adminRepo.findOne({ where: { user: { id: adminId } } });
            if (!adminProfile) {
                throw new NotFoundException('Admin profile not found');
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(dto.user.passwordHash, salt);

            const user = userRepo.create({
                ...dto.user,
                passwordHash: hashedPassword,
                role: UserRole.ATHLETE,
                accountStatus: AccountStatus.ACTIVE,
            });

            const savedUser = await userRepo.save(user);

            const { facultyId, departmentId, sportIds, ...profileFields } = dto.profile;

            const athleteProfile = athleteRepo.create({
                ...profileFields,
                user: savedUser,
                verificationStatus: VerificationStatus.APPROVED,
                verifiedBy: adminProfile,
                verifiedAt: new Date(),
                verificationNotes: 'Legacy athlete registered by administrator',
                faculty: facultyId ? ({ id: facultyId } as any) : null,
                department: departmentId ? ({ id: departmentId } as any) : null,
            });

            await athleteRepo.save(athleteProfile);

            if (dto.profile.sportIds && dto.profile.sportIds.length > 0) {
                const athleteSportRepo = this.athleteSportRepository.getRepository(manager);
                for (const sportId of dto.profile.sportIds) {
                    const assignment = athleteSportRepo.create({
                        athleteProfile: athleteProfile,
                        sport: { id: sportId } as any,
                        isPrimary: false,
                        status: AthleteSportStatus.ACTIVE,
                        joinedAt: new Date(),
                    });
                    await athleteSportRepo.save(assignment);
                }
            }

            (savedUser as any).passwordHash = undefined;
            return savedUser;
        });
    }
}
