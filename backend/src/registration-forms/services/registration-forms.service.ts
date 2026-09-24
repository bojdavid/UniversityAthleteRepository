import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { DataSource, EntityManager, In, Brackets } from 'typeorm';
import { RegistrationFormRepository } from '../repositories/registration-form.repository';
import { FormResponseRepository } from '../repositories/form-response.repository';
import { AthleteProfileRepository } from '../../athletes/repositories/athlete-profile.repository';
import { CoachProfileRepository } from '../../coaches/repositories/coach-profile.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { FormResponsesService } from './form-responses.service';
import { CreateRegistrationFormDto } from '../dto/create-registration-form.dto';
import { UpdateRegistrationFormDto } from '../dto/update-registration-form.dto';
import { SubmitFormDto } from '../dto/submit-form.dto';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { RegistrationForm } from '../entities/registration-form.entity';
import { RegistrationFormStatus } from '../../common/entities/base.entity';
import { FormField } from '../entities/form-field.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';

@Injectable()
export class RegistrationFormsService {
    constructor(
        private readonly registrationFormRepository: RegistrationFormRepository,
        private readonly formResponseRepository: FormResponseRepository,
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly coachProfileRepository: CoachProfileRepository,
        private readonly userRepository: UserRepository,
        private readonly formResponsesService: FormResponsesService,
        private readonly dataSource: DataSource,
    ) {}

    // Delegations for submissions and responses
    submitForm = (formId: string, athleteUserId: string, dto: SubmitFormDto) =>
        this.formResponsesService.submitForm(formId, athleteUserId, dto);
    getAthleteResponses = (formId: string, athleteUserId: string) =>
        this.formResponsesService.getAthleteResponses(formId, athleteUserId);
    exportFormResponses = (formId: string, coachUserId: string) =>
        this.formResponsesService.exportFormResponses(formId, coachUserId);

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
            relations: { athleteSports: { sport: true } },
        });

        if (!athlete) throw new NotFoundException('Athlete not found');

        const sportIds = athlete.athleteSports?.map((as) => as.sport.id) || [];

        const query = repo.createQueryBuilder('form')
            .leftJoinAndSelect('form.sport', 'sport')
            .leftJoinAndSelect('form.coachProfile', 'coachProfile')
            .leftJoin('form.targetedAthletes', 'targetedAthlete')
            .where('form.status = :status', { status: RegistrationFormStatus.PUBLISHED })
            .andWhere(
                new Brackets((qb) => {
                    if (sportIds.length > 0) {
                        qb.where('(form.isForAllAthletes = true AND form.sport_id IN (:...sportIds))', { sportIds })
                            .orWhere('form.isForAllAthletes = true AND form.sport_id IS NULL')
                            .orWhere('targetedAthlete.id = :athleteId', { athleteId: athlete.id });
                    } else {
                        qb.where('form.isForAllAthletes = true AND form.sport_id IS NULL')
                            .orWhere('targetedAthlete.id = :athleteId', { athleteId: athlete.id });
                    }
                }),
            );

        const forms = await query.orderBy('form.createdAt', 'DESC').getMany();

        if (forms.length > 0) {
            const formIds = forms.map((f) => f.id);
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
            formResponsesRaw.forEach((r) => submittedMap.set(r.formId, new Date(r.lastSubmittedAt)));

            return forms.map((f) => {
                const isSubmitted = submittedMap.has(f.id);
                const lastSubmittedAt = submittedMap.get(f.id);
                (f as any).isSubmitted = isSubmitted;

                if (isSubmitted && f.updatedAt && lastSubmittedAt) {
                    (f as any).hasUpdates = f.updatedAt > lastSubmittedAt;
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

        const formIds = forms.map((f) => f.id);

        const responseStats = await responseRepo.createQueryBuilder('response')
            .select('field.form_id', 'formId')
            .addSelect('COUNT(DISTINCT response.athlete_profile_id)', 'responseCount')
            .innerJoin('response.formField', 'field')
            .where('field.form_id IN (:...formIds)', { formIds })
            .groupBy('field.form_id')
            .getRawMany();

        const statsMap = new Map();
        responseStats.forEach((stat) => statsMap.set(stat.formId, parseInt(stat.responseCount, 10)));

        return forms.map((f) => {
            (f as any).responseCount = statsMap.get(f.id) || 0;
            return f;
        });
    }

    async findById(id: string): Promise<RegistrationForm> {
        const repo = this.registrationFormRepository.getRepository();
        const form = await repo.findOne({
            where: { id },
            relations: { sport: true, coachProfile: true, fields: true },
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

            let targetedAthletes: AthleteProfile[] = [];
            if (!dto.isForAllAthletes && dto.targetAthleteIds && dto.targetAthleteIds.length > 0) {
                targetedAthletes = await athleteRepo.find({
                    where: { id: In(dto.targetAthleteIds) },
                });
            }

            const { fields, targetAthleteIds, sportId, ...formDto } = dto;

            const form = repo.create({
                ...formDto,
                isForAllAthletes: dto.isForAllAthletes !== false,
                coachProfile: coach,
                sport: sportId ? ({ id: sportId } as any) : null,
                status: dto.status || RegistrationFormStatus.PUBLISHED,
                publishedAt: dto.status === RegistrationFormStatus.PUBLISHED || !dto.status ? new Date() : null,
                createdBy: user || null,
                targetedAthletes: targetedAthletes.length > 0 ? targetedAthletes : undefined,
            });

            const savedForm = await repo.save(form);

            if (fields && fields.length > 0) {
                const formFields = fields.map((f, index) =>
                    fieldRepo.create({
                        ...f,
                        displayOrder: f.displayOrder !== undefined ? f.displayOrder : index,
                        form: savedForm,
                    }),
                );
                await fieldRepo.save(formFields);
            }

            return repo.findOne({
                where: { id: savedForm.id },
                relations: { fields: true, sport: true, coachProfile: true, targetedAthletes: true },
            });
        });
    }

    async updateForm(id: string, dto: UpdateRegistrationFormDto, userId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.registrationFormRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);

            const form = await repo.findOne({
                where: { id },
                relations: { coachProfile: { user: true }, fields: true, targetedAthletes: true },
            });

            if (!form) throw new NotFoundException('Registration form not found');

            if (form.coachProfile.user.id !== userId) {
                throw new ForbiddenException('You can only update your own forms');
            }

            const user = await userRepo.findOne({ where: { id: userId } });

            if (dto.targetAthleteIds !== undefined) {
                if (!dto.isForAllAthletes && dto.targetAthleteIds.length > 0) {
                    form.targetedAthletes = await athleteRepo.find({
                        where: { id: In(dto.targetAthleteIds) },
                    });
                } else {
                    form.targetedAthletes = [];
                }
            }

            if (dto.sportId !== undefined) {
                form.sport = dto.sportId ? ({ id: dto.sportId } as any) : null;
            }

            if (dto.title) form.title = dto.title;
            if (dto.description !== undefined) form.description = dto.description;
            if (dto.isForAllAthletes !== undefined) form.isForAllAthletes = dto.isForAllAthletes;
            if (dto.submissionDeadline !== undefined) {
                form.submissionDeadline = dto.submissionDeadline ? new Date(dto.submissionDeadline) : null;
            }
            if (dto.status !== undefined) {
                form.status = dto.status;
                if (dto.status === RegistrationFormStatus.PUBLISHED && !form.publishedAt) {
                    form.publishedAt = new Date();
                } else if (dto.status === RegistrationFormStatus.CLOSED && !form.closedAt) {
                    form.closedAt = new Date();
                }
            }

            form.updatedBy = user || null;
            await repo.save(form);

            if (dto.fields) {
                const fieldRepo = manager.getRepository(FormField);
                const existingFields = await fieldRepo.find({ where: { form: { id: form.id } } });
                const updatedFieldIds = new Set<string>();

                for (const [index, fieldDto] of dto.fields.entries()) {
                    if (fieldDto.id && existingFields.some(f => f.id === fieldDto.id)) {
                        const existingField = existingFields.find(f => f.id === fieldDto.id)!;
                        existingField.fieldName = fieldDto.fieldName;
                        existingField.fieldLabel = fieldDto.fieldLabel;
                        existingField.fieldType = fieldDto.fieldType;
                        existingField.isRequired = fieldDto.isRequired !== undefined ? fieldDto.isRequired : existingField.isRequired;
                        existingField.displayOrder = index;
                        if (fieldDto.options) existingField.options = fieldDto.options;
                        if (fieldDto.placeholder) existingField.placeholder = fieldDto.placeholder;
                        await fieldRepo.save(existingField);
                        updatedFieldIds.add(existingField.id);
                    } else {
                        const newField = fieldRepo.create({
                            ...fieldDto,
                            displayOrder: index,
                            form: form,
                        });
                        const savedNewField = await fieldRepo.save(newField);
                        updatedFieldIds.add(savedNewField.id);
                    }
                }

                const fieldsToDelete = existingFields.filter(f => !updatedFieldIds.has(f.id));
                if (fieldsToDelete.length > 0) {
                    try {
                        await fieldRepo.remove(fieldsToDelete);
                    } catch (error: any) {
                        if (error.code === '23503') {
                            throw new BadRequestException('Cannot delete fields that have already been answered by athletes.');
                        }
                        throw error;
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
}
