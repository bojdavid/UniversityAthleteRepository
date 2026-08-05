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

@Injectable()
export class AthletesService {
    constructor(
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly userRepository: UserRepository,
        private readonly documentRepository: DocumentRepository,
        private readonly adminProfileRepository: AdminProfileRepository,
        private readonly dataSource: DataSource,
    ) {}

    async registerAthlete(dto: CreateAthleteRequestDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const userRepo = this.userRepository.getRepository(manager);
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);

            const existingUser = await userRepo.findOne({ where: { email: dto.user.email } });
            if (existingUser) {
                throw new ConflictException('User with this email already exists');
            }

            const existingMatric = await athleteRepo.findOne({ where: { matricNumber: dto.profile.matricNumber } });
            if (existingMatric) {
                throw new ConflictException('Athlete with this matric number already exists');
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

    async reviewAthleteVerification(athleteProfileId: string, status: VerificationStatus, notes: string | null, reviewerUserId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const adminRepo = this.adminProfileRepository.getRepository(manager);

            const profile = await athleteRepo.findOne({ where: { id: athleteProfileId }, relations: { user: true, verifiedBy: true } });
            if (!profile) throw new NotFoundException('Athlete profile not found');

            const admin = await adminRepo.findOne({ where: { user: { id: reviewerUserId } } });
            if (!admin) throw new NotFoundException('Reviewer admin profile not found');

            profile.verificationStatus = status;
            profile.verificationNotes = notes || null;
            profile.verifiedBy = admin;
            profile.verifiedAt = new Date();

            if (status === VerificationStatus.APPROVED) {
                profile.user.accountStatus = AccountStatus.ACTIVE;
            } else if (status === VerificationStatus.REJECTED) {
                // Keep the current accountStatus, or set to a specific state. 
                // Typically stays PENDING_VERIFICATION until they fix it.
            }

            if (status === VerificationStatus.APPROVED) {
                const userRepo = this.userRepository.getRepository(manager);
                await userRepo.save(profile.user);
            }

            return athleteRepo.save(profile);
        });
    }
}
