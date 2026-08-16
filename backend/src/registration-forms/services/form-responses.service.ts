import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager, In } from 'typeorm';
import { RegistrationFormRepository } from '../repositories/registration-form.repository';
import { FormResponseRepository } from '../repositories/form-response.repository';
import { AthleteProfileRepository } from '../../athletes/repositories/athlete-profile.repository';
import { SubmitFormDto } from '../dto/submit-form.dto';
import { FormResponse } from '../entities/form-response.entity';
import { FormField } from '../entities/form-field.entity';

@Injectable()
export class FormResponsesService {
    constructor(
        private readonly registrationFormRepository: RegistrationFormRepository,
        private readonly formResponseRepository: FormResponseRepository,
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly dataSource: DataSource,
    ) {}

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
            const fieldIds = formFields.map((f) => f.id);

            if (fieldIds.length > 0) {
                await responseRepo.delete({
                    athleteProfile: { id: athlete.id },
                    formField: { id: In(fieldIds) },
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

        const responseMap: Record<string, any> = {};
        for (const r of responses) {
            try {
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
            relations: { fields: true },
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
