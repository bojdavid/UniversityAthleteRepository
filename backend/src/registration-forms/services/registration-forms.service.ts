import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { RegistrationFormRepository } from '../repositories/registration-form.repository';
import { CreateRegistrationFormDto } from '../dto/create-registration-form.dto';
import { UpdateRegistrationFormDto } from '../dto/update-registration-form.dto';
import { RegistrationFormStatus } from '../../common/entities/base.entity';
import { CoachProfileRepository } from '../../coaches/repositories/coach-profile.repository';
import { UserRepository } from '../../users/repositories/user.repository';

@Injectable()
export class RegistrationFormsService {
    constructor(
        private readonly registrationFormRepository: RegistrationFormRepository,
        private readonly coachProfileRepository: CoachProfileRepository,
        private readonly userRepository: UserRepository,
        private readonly dataSource: DataSource,
    ) {}

    async createForm(dto: CreateRegistrationFormDto, userId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.registrationFormRepository.getRepository(manager);
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const coach = await coachRepo.findOne({ where: { user: { id: userId } } });
            if (!coach) throw new NotFoundException('Coach profile not found for this user');
            
            const user = await userRepo.findOne({ where: { id: userId } });

            const form = repo.create({
                ...dto,
                coachProfile: coach,
                sport: dto.sportId ? { id: dto.sportId } as any : null,
                status: RegistrationFormStatus.DRAFT,
                createdBy: user || null,
            });
            return repo.save(form);
        });
    }

    async updateForm(id: string, dto: UpdateRegistrationFormDto, userId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.registrationFormRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const form = await repo.findOne({ where: { id } });
            if (!form) throw new NotFoundException('Registration form not found');
            
            const user = await userRepo.findOne({ where: { id: userId } });
            
            if (dto.title) form.title = dto.title;
            if (dto.description) form.description = dto.description;
            if (dto.sportId !== undefined) form.sport = dto.sportId ? { id: dto.sportId } as any : null;
            if (dto.isActive !== undefined) form.isActive = dto.isActive;
            if (dto.isRequired !== undefined) form.isRequired = dto.isRequired;
            if (dto.submissionDeadline !== undefined) form.submissionDeadline = dto.submissionDeadline ? new Date(dto.submissionDeadline) : null;
            
            form.updatedBy = user || null;
            return repo.save(form);
        });
    }

    async updateFormStatus(id: string, status: RegistrationFormStatus, userId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.registrationFormRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const form = await repo.findOne({ where: { id } });
            if (!form) throw new NotFoundException('Registration form not found');
            
            const user = await userRepo.findOne({ where: { id: userId } });
            
            form.status = status;
            form.updatedBy = user || null;
            
            if (status === RegistrationFormStatus.PUBLISHED) {
                form.publishedAt = new Date();
            } else if (status === RegistrationFormStatus.CLOSED) {
                form.closedAt = new Date();
            }
            
            return repo.save(form);
        });
    }

    async softDeleteForm(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.registrationFormRepository.getRepository(manager);
            const form = await repo.findOne({ where: { id } });
            if (!form) throw new NotFoundException('Registration form not found');
            await repo.softDelete(id);
            return { message: 'Registration form deleted' };
        });
    }
}
