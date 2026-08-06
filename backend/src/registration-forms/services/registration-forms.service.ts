import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { RegistrationFormRepository } from '../repositories/registration-form.repository';
import { FormResponseRepository } from '../repositories/form-response.repository';
import { AthleteProfileRepository } from '../../athletes/repositories/athlete-profile.repository';
import { CreateRegistrationFormDto } from '../dto/create-registration-form.dto';
import { UpdateRegistrationFormDto } from '../dto/update-registration-form.dto';
import { SubmitFormDto } from '../dto/submit-form.dto';
import { FormResponse } from '../entities/form-response.entity';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { RegistrationForm } from '../entities/registration-form.entity';
import { RegistrationFormStatus } from '../../common/entities/base.entity';
import { CoachProfileRepository } from '../../coaches/repositories/coach-profile.repository';
import { UserRepository } from '../../users/repositories/user.repository';

@Injectable()
export class RegistrationFormsService {
    constructor(
        private readonly registrationFormRepository: RegistrationFormRepository,
        private readonly formResponseRepository: FormResponseRepository,
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly coachProfileRepository: CoachProfileRepository,
        private readonly userRepository: UserRepository,
        private readonly dataSource: DataSource,
    ) {}

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResultDto<RegistrationForm>> {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.registrationFormRepository.getRepository();
        const query = repo.createQueryBuilder('form')
            .leftJoinAndSelect('form.sport', 'sport')
            .leftJoinAndSelect('form.coachProfile', 'coachProfile')
            .where('form.deletedAt IS NULL');

        if (search) {
            query.andWhere('form.title ILIKE :search', { search: `%${search}%` });
        }

        const [data, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('form.createdAt', 'DESC')
            .getManyAndCount();

        return {
            data,
            meta: { total, limit, offset },
        };
    }

    async findById(id: string): Promise<RegistrationForm> {
        const repo = this.registrationFormRepository.getRepository();
        const form = await repo.findOne({ 
            where: { id },
            relations: { sport: true, coachProfile: true, fields: true }
        });
        
        if (!form) throw new NotFoundException('Registration form not found');
        return form;
    }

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
            
            const form = await repo.findOne({ where: { id }, relations: { coachProfile: { user: true } } });
            if (!form) throw new NotFoundException('Registration form not found');
            
            if (form.coachProfile.user.id !== userId) {
                throw new ForbiddenException('You can only update your own forms');
            }
            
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
            
            const form = await repo.findOne({ where: { id }, relations: { coachProfile: { user: true } } });
            if (!form) throw new NotFoundException('Registration form not found');
            
            if (form.coachProfile.user.id !== userId) {
                throw new ForbiddenException('You can only update your own forms');
            }
            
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

    async softDeleteForm(id: string, userId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.registrationFormRepository.getRepository(manager);
            const form = await repo.findOne({ where: { id }, relations: { coachProfile: { user: true } } });
            if (!form) throw new NotFoundException('Registration form not found');
            
            if (form.coachProfile.user.id !== userId) {
                throw new ForbiddenException('You can only delete your own forms');
            }
            
            await repo.softDelete(id);
            return { message: 'Registration form deleted' };
        });
    }

    async submitForm(formId: string, athleteUserId: string, dto: SubmitFormDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const formRepo = this.registrationFormRepository.getRepository(manager);
            const responseRepo = this.formResponseRepository.getRepository(manager);
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);

            const form = await formRepo.findOne({ where: { id: formId } });
            if (!form) throw new NotFoundException('Registration form not found');
            
            const athlete = await athleteRepo.findOne({ where: { user: { id: athleteUserId } } });
            if (!athlete) throw new NotFoundException('Athlete profile not found');

            const responses: FormResponse[] = [];
            for (const [fieldId, value] of Object.entries(dto.responses)) {
                responses.push(
                    responseRepo.create({
                        athleteProfile: athlete,
                        formField: { id: fieldId } as any,
                        value: typeof value === 'string' ? value : JSON.stringify(value),
                    })
                );
            }

            return responseRepo.save(responses);
        });
    }
}
