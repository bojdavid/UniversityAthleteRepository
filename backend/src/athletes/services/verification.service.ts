import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { AthleteProfileRepository } from '../repositories/athlete-profile.repository';
import { AdminProfileRepository } from '../../sports-administrators/repositories/admin-profile.repository';
import { CoachProfileRepository } from '../../coaches/repositories/coach-profile.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { DocumentRepository } from '../../documents/repositories/document.repository';
import { VerificationStatus, AccountStatus, ReviewStatus } from '../../common/entities/base.entity';

@Injectable()
export class VerificationService {
    constructor(
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly adminProfileRepository: AdminProfileRepository,
        private readonly coachProfileRepository: CoachProfileRepository,
        private readonly userRepository: UserRepository,
        private readonly documentRepository: DocumentRepository,
        private readonly dataSource: DataSource,
    ) {}

    async verifyAthlete(athleteProfileId: string, status: VerificationStatus, notes: string | null, reviewerUserId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const adminRepo = this.adminProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);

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
                await userRepo.save(profile.user);
            }

            return athleteRepo.save(profile);
        });
    }

    async approveAthlete(athleteProfileId: string, reviewerUserId: string, notes?: string) {
        return this.verifyAthlete(athleteProfileId, VerificationStatus.APPROVED, notes || 'Approved', reviewerUserId);
    }

    async rejectAthlete(athleteProfileId: string, reviewerUserId: string, notes: string) {
        return this.verifyAthlete(athleteProfileId, VerificationStatus.REJECTED, notes, reviewerUserId);
    }

    async requestCorrections(athleteProfileId: string, reviewerUserId: string, notes: string) {
        return this.verifyAthlete(athleteProfileId, VerificationStatus.PENDING, notes, reviewerUserId);
    }

    // Coach/Captain: Approve or reject an athlete registration
    async approveAthleteByCoach(athleteProfileId: string, reviewerUserId: string, notes?: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);

            const profile = await athleteRepo.findOne({ where: { id: athleteProfileId }, relations: { user: true } });
            if (!profile) throw new NotFoundException('Athlete profile not found');

            const coach = await coachRepo.findOne({ where: { user: { id: reviewerUserId } } });
            if (!coach) throw new NotFoundException('Coach profile not found for the given user');

            profile.verificationStatus = VerificationStatus.APPROVED;
            profile.verificationNotes = notes || 'Approved by coach';
            profile.verifiedAt = new Date();

            profile.user.accountStatus = AccountStatus.ACTIVE;
            await userRepo.save(profile.user);

            return athleteRepo.save(profile);
        });
    }

    async rejectAthleteByCoach(athleteProfileId: string, reviewerUserId: string, notes: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const coachRepo = this.coachProfileRepository.getRepository(manager);

            const profile = await athleteRepo.findOne({ where: { id: athleteProfileId }, relations: { user: true } });
            if (!profile) throw new NotFoundException('Athlete profile not found');

            const coach = await coachRepo.findOne({ where: { user: { id: reviewerUserId } } });
            if (!coach) throw new NotFoundException('Coach profile not found for the given user');

            profile.verificationStatus = VerificationStatus.REJECTED;
            profile.verificationNotes = notes;
            profile.verifiedAt = new Date();

            return athleteRepo.save(profile);
        });
    }

    async verifyUploadedDocument(documentId: string, status: ReviewStatus, notes: string | null, reviewerUserId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const docRepo = this.documentRepository.getRepository(manager);
            const adminRepo = this.adminProfileRepository.getRepository(manager);

            const document = await docRepo.findOne({ where: { id: documentId } });
            if (!document) throw new NotFoundException('Document not found');

            const admin = await adminRepo.findOne({ where: { user: { id: reviewerUserId } } });
            if (!admin) throw new NotFoundException('Reviewer admin profile not found');

            document.reviewStatus = status;
            document.reviewComments = notes || null;
            document.verifiedBy = admin;
            document.verifiedAt = new Date();

            return docRepo.save(document);
        });
    }

    async rejectUploadedDocument(documentId: string, reviewerUserId: string, notes: string) {
        return this.verifyUploadedDocument(documentId, ReviewStatus.REJECTED, notes, reviewerUserId);
    }
}
