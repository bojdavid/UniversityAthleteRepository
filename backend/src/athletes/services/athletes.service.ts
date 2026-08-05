import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { AthleteProfileRepository } from '../repositories/athlete-profile.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { DocumentRepository } from '../../documents/repositories/document.repository';
import { CreateAthleteRequestDto } from '../dto/create-athlete-request.dto';
import { UpdateAthleteProfileDto } from '../dto/update-athlete-profile.dto';
import { AdminProfileRepository } from '../../sports-administrators/repositories/admin-profile.repository';
import { CreateDocumentDto } from '../../documents/dto/create-document.dto';
import { UserRole, AccountStatus, VerificationStatus } from '../../common/entities/base.entity';
import * as bcrypt from 'bcrypt';
import { AthleteAlreadyExistsException } from '../../common/exceptions/domain.exceptions';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { AthleteProfile } from '../entities/athlete-profile.entity';

@Injectable()
export class AthletesService {
    constructor(
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly userRepository: UserRepository,
        private readonly documentRepository: DocumentRepository,
        private readonly adminProfileRepository: AdminProfileRepository,
        private readonly dataSource: DataSource,
    ) {}

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResultDto<AthleteProfile>> {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.athleteProfileRepository.getRepository();
        const query = repo.createQueryBuilder('athlete')
            .leftJoinAndSelect('athlete.user', 'user')
            .leftJoinAndSelect('athlete.faculty', 'faculty')
            .leftJoinAndSelect('athlete.department', 'department')
            .where('athlete.deletedAt IS NULL');

        if (search) {
            query.andWhere(
                '(athlete.matricNumber ILIKE :search OR user.firstName ILIKE :search OR user.lastName ILIKE :search)',
                { search: `%${search}%` }
            );
        }

        const [data, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('athlete.createdAt', 'DESC')
            .getManyAndCount();

        return {
            data,
            meta: { total, limit, offset },
        };
    }

    async findById(id: string): Promise<AthleteProfile> {
        const repo = this.athleteProfileRepository.getRepository();
        const profile = await repo.findOne({ 
            where: { id },
            relations: { user: true, faculty: true, department: true }
        });
        
        if (!profile) throw new NotFoundException('Athlete not found');
        return profile;
    }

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

            const athleteProfile = athleteRepo.create({
                ...dto.profile,
                user: savedUser,
                verificationStatus: VerificationStatus.PENDING,
            });

            await athleteRepo.save(athleteProfile);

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

            const athleteProfile = athleteRepo.create({
                ...dto.profile,
                user: savedUser,
                verificationStatus: VerificationStatus.APPROVED,
                verifiedBy: adminProfile,
                verifiedAt: new Date(),
                verificationNotes: 'Legacy athlete registered by administrator',
            });

            await athleteRepo.save(athleteProfile);

            (savedUser as any).passwordHash = undefined;
            return savedUser;
        });
    }

    async updateAthleteProfile(id: string, updateDto: UpdateAthleteProfileDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const profile = await athleteRepo.findOne({ where: { id }, relations: { user: true } });
            
            if (!profile) {
                throw new NotFoundException('Athlete profile not found');
            }

            Object.assign(profile, updateDto);
            return athleteRepo.save(profile);
        });
    }

    async changeDepartmentFaculty(id: string, facultyId: string, departmentId: string) {
        // Since we are validating in controller, we just update the profile directly
        return this.updateAthleteProfile(id, { facultyId, departmentId });
    }

    async uploadDocument(athleteProfileId: string, documentDto: CreateDocumentDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const docRepo = this.documentRepository.getRepository(manager);
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);

            const profile = await athleteRepo.findOne({ where: { id: athleteProfileId } });
            if (!profile) {
                throw new NotFoundException('Athlete profile not found');
            }

            const document = docRepo.create({
                ...documentDto,
                athleteProfile: profile,
                uploadedBy: profile.user,
            });

            return docRepo.save(document);
        });
    }
    async suspendAthlete(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await athleteRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) {
                throw new NotFoundException('Athlete profile not found');
            }
            
            profile.user.accountStatus = AccountStatus.SUSPENDED;
            await userRepo.save(profile.user);
            
            return { message: 'Athlete suspended successfully' };
        });
    }

    async activateAthlete(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await athleteRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) {
                throw new NotFoundException('Athlete profile not found');
            }
            
            profile.user.accountStatus = AccountStatus.ACTIVE;
            await userRepo.save(profile.user);
            
            return { message: 'Athlete activated successfully' };
        });
    }

    async softDeleteAthlete(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await athleteRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) {
                throw new NotFoundException('Athlete profile not found');
            }
            
            await athleteRepo.softDelete(id);
            if (profile.user) {
                await userRepo.softDelete(profile.user.id);
            }
            
            return { message: 'Athlete deleted successfully' };
        });
    }
}
