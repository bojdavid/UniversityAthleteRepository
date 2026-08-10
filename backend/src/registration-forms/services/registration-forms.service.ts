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
import { FormField } from '../entities/form-field.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';
import { In, Brackets } from 'typeorm';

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

    async findForAthlete(athleteUserId: string): Promise<RegistrationForm[]> {
        const repo = this.registrationFormRepository.getRepository();
        const athleteRepo = this.athleteProfileRepository.getRepository();
        
        const athlete = await athleteRepo.findOne({ 
            where: { user: { id: athleteUserId } },
            relations: { athleteSports: { sport: true } }
        });
        
        if (!athlete) throw new NotFoundException('Athlete not found');
        
        const sportIds = athlete.athleteSports?.map(as => as.sport.id) || [];
        
        const query = repo.createQueryBuilder('form')
            .leftJoinAndSelect('form.sport', 'sport')
            .leftJoinAndSelect('form.coachProfile', 'coachProfile')
            .leftJoin('form.targetedAthletes', 'targetedAthlete')
            .where('form.status = :status', { status: RegistrationFormStatus.PUBLISHED })
            .andWhere(new Brackets(qb => {
                // If they have sports, they can get "all athletes" forms for those sports
                if (sportIds.length > 0) {
                    qb.where('(form.isForAllAthletes = true AND form.sport_id IN (:...sportIds))', { sportIds })
                      .orWhere('form.isForAllAthletes = true AND form.sport_id IS NULL')
                      .orWhere('targetedAthlete.id = :athleteId', { athleteId: athlete.id });
                } else {
                    qb.where('form.isForAllAthletes = true AND form.sport_id IS NULL')
                      .orWhere('targetedAthlete.id = :athleteId', { athleteId: athlete.id });
                }
            }));
            
        const forms = await query.orderBy('form.createdAt', 'DESC').getMany();

        if (forms.length > 0) {
            const formIds = forms.map(f => f.id);
            const responseRepo = this.formResponseRepository.getRepository();
            
            const formResponsesRaw = await responseRepo.createQueryBuilder('response')
                .select('field.form_id', 'formId')
                .addSelect('MAX(response.updated_at)', 'lastSubmittedAt')
                .innerJoin('response.formField', 'field')
                .where('response.athlete_profile_id = :athleteId', { athleteId: athlete.id })
                .andWhere('field.form_id IN (:...formIds)', { formIds })
                .groupBy('field.form_id')
                .getRawMany();
                
            const submittedMap = new Map();
            formResponsesRaw.forEach(r => submittedMap.set(r.formId, new Date(r.lastSubmittedAt)));
            
            return forms.map(f => {
                const isSubmitted = submittedMap.has(f.id);
                const lastSubmittedAt = submittedMap.get(f.id);
                (f as any).isSubmitted = isSubmitted;
                
                // Form is considered "updated" if it was modified after the athlete's last submission
                if (isSubmitted && f.updatedAt && lastSubmittedAt) {
                    (f as any).hasUpdates = f.updatedAt > lastSubmittedAt;
                } else if (!isSubmitted) {
                    // Not even submitted yet, so it doesn't need an 'updated' badge
                    (f as any).hasUpdates = false;
                } else {
                    (f as any).hasUpdates = false;
                }
                
                return f;
            });
        }
        
        return forms;
    }

    async findForCoach(coachUserId: string) {
        const repo = this.registrationFormRepository.getRepository();
        const responseRepo = this.formResponseRepository.getRepository();
        
        const forms = await repo.createQueryBuilder('form')
            .leftJoinAndSelect('form.sport', 'sport')
            .where('form.coach_profile_id = (SELECT id FROM coach_profiles WHERE user_id = :userId)', { userId: coachUserId })
            .andWhere('form.deletedAt IS NULL')
            .orderBy('form.createdAt', 'DESC')
            .getMany();

        if (forms.length === 0) return [];

        const formIds = forms.map(f => f.id);
        
        const responseStats = await responseRepo.createQueryBuilder('response')
            .select('field.form_id', 'formId')
            .addSelect('COUNT(DISTINCT response.athlete_profile_id)', 'responseCount')
            .innerJoin('response.formField', 'field')
            .where('field.form_id IN (:...formIds)', { formIds })
            .groupBy('field.form_id')
            .getRawMany();

        const statsMap = new Map();
        responseStats.forEach(stat => statsMap.set(stat.formId, parseInt(stat.responseCount, 10)));

        return forms.map(f => {
            (f as any).responseCount = statsMap.get(f.id) || 0;
            return f;
        });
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
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const fieldRepo = manager.getRepository(FormField);
            
            const coach = await coachRepo.findOne({ where: { user: { id: userId } } });
            if (!coach) throw new NotFoundException('Coach profile not found for this user');
            
            const user = await userRepo.findOne({ where: { id: userId } });

            // Handle targeted athletes
            let targetedAthletes: AthleteProfile[] = [];
            if (!dto.isForAllAthletes && dto.targetAthleteIds && dto.targetAthleteIds.length > 0) {
                targetedAthletes = await athleteRepo.find({
                    where: { id: In(dto.targetAthleteIds) }
                });
            }

            // Remove DTO fields that shouldn't go directly to form.create
            const { fields, targetAthleteIds, sportId, ...formDto } = dto;

            const form = repo.create({
                ...formDto,
                isForAllAthletes: dto.isForAllAthletes !== false,
                coachProfile: coach,
                sport: sportId ? { id: sportId } as any : null,
                status: dto.status || RegistrationFormStatus.PUBLISHED,
                publishedAt: (dto.status === RegistrationFormStatus.PUBLISHED || !dto.status) ? new Date() : null,
                createdBy: user || null,
                targetedAthletes: targetedAthletes.length > 0 ? targetedAthletes : undefined,
            });
            const savedForm = await repo.save(form);

            // Handle custom fields
            if (fields && fields.length > 0) {
                const formFields = fields.map((field, index) => {
                    return fieldRepo.create({
                        ...field,
                        displayOrder: index,
                        form: savedForm
                    });
                });
                await fieldRepo.save(formFields);
            }

            return repo.findOne({ where: { id: savedForm.id }, relations: { fields: true, targetedAthletes: true, sport: true } });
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
            if (dto.status !== undefined) {
                if (dto.status === RegistrationFormStatus.PUBLISHED && form.status !== RegistrationFormStatus.PUBLISHED) {
                    form.publishedAt = new Date();
                }
                form.status = dto.status;
            }
            if (dto.submissionDeadline !== undefined) form.submissionDeadline = dto.submissionDeadline ? new Date(dto.submissionDeadline) : null;
            
            form.updatedBy = user || null;
            await repo.save(form);

            // Handle custom fields
            if (dto.fields && dto.fields.length > 0) {
                const fieldRepo = manager.getRepository(FormField);
                
                for (const [index, fieldDto] of dto.fields.entries()) {
                    if (fieldDto.id) {
                        // Update existing field
                        const existingField = await fieldRepo.findOne({ where: { id: fieldDto.id, form: { id: form.id } } });
                        if (existingField) {
                            existingField.fieldName = fieldDto.fieldName;
                            existingField.fieldLabel = fieldDto.fieldLabel;
                            existingField.fieldType = fieldDto.fieldType;
                            existingField.isRequired = fieldDto.isRequired !== undefined ? fieldDto.isRequired : existingField.isRequired;
                            existingField.displayOrder = index;
                            if (fieldDto.options) existingField.options = fieldDto.options;
                            if (fieldDto.placeholder) existingField.placeholder = fieldDto.placeholder;
                            await fieldRepo.save(existingField);
                        }
                    } else {
                        // Create new field
                        const newField = fieldRepo.create({
                            ...fieldDto,
                            displayOrder: index,
                            form: form
                        });
                        await fieldRepo.save(newField);
                    }
                }
            }
            
            return repo.findOne({ where: { id }, relations: { fields: true } });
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

            // Delete existing responses for this athlete and form (if they are updating)
            const fieldRepo = manager.getRepository(FormField);
            const formFields = await fieldRepo.find({ where: { form: { id: formId } } });
            const fieldIds = formFields.map(f => f.id);
            
            if (fieldIds.length > 0) {
                await responseRepo.delete({
                    athleteProfile: { id: athlete.id },
                    formField: { id: In(fieldIds) }
                });
            }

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

    async getAthleteResponses(formId: string, athleteUserId: string) {
        const responseRepo = this.formResponseRepository.getRepository();
        const athleteRepo = this.athleteProfileRepository.getRepository();

        const athlete = await athleteRepo.findOne({ where: { user: { id: athleteUserId } } });
        if (!athlete) throw new NotFoundException('Athlete profile not found');

        const responses = await responseRepo.createQueryBuilder('response')
            .leftJoinAndSelect('response.formField', 'field')
            .where('response.athlete_profile_id = :athleteId', { athleteId: athlete.id })
            .andWhere('field.form_id = :formId', { formId })
            .getMany();

        // Convert the responses back to the frontend's simple { fieldId: value } map
        const responseMap: Record<string, any> = {};
        for (const r of responses) {
            try {
                // Try parsing JSON if it was stored as JSON (e.g. checkbox arrays)
                responseMap[r.formField.id] = r.value ? JSON.parse(r.value) : null;
            } catch {
                responseMap[r.formField.id] = r.value;
            }
        }

        return responseMap;
    }

    async exportFormResponses(formId: string, coachUserId: string) {
        const repo = this.registrationFormRepository.getRepository();
        const responseRepo = this.formResponseRepository.getRepository();

        const form = await repo.findOne({ 
            where: { id: formId, coachProfile: { user: { id: coachUserId } } },
            relations: { fields: true }
        });

        if (!form) throw new NotFoundException('Registration form not found or you do not have permission');

        const responses = await responseRepo.createQueryBuilder('response')
            .leftJoinAndSelect('response.formField', 'field')
            .leftJoinAndSelect('response.athleteProfile', 'athlete')
            .leftJoinAndSelect('athlete.user', 'user')
            .leftJoinAndSelect('athlete.faculty', 'faculty')
            .leftJoinAndSelect('athlete.department', 'department')
            .where('field.form_id = :formId', { formId })
            .orderBy('response.createdAt', 'DESC')
            .getMany();

        return { form, responses };
    }
}
