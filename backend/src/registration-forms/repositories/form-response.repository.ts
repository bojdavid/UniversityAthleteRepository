import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { FormResponse } from '../entities/form-response.entity';

@Injectable()
export class FormResponseRepository extends BaseRepository<FormResponse> {
    constructor(
        @InjectRepository(FormResponse)
        repository: Repository<FormResponse>,
    ) {
        super(repository);
    }

    /**
     * Find responses by athlete profile
     */
    async findByAthleteProfile(athleteProfileId: string, relations?: string[]): Promise<FormResponse[]> {
        return this.findAll({
            where: { athleteProfile: { id: athleteProfileId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find responses by form field
     */
    async findByFormField(formFieldId: string, relations?: string[]): Promise<FormResponse[]> {
        return this.findAll({
            where: { formField: { id: formFieldId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find a single response by athlete and form field
     */
    async findByAthleteAndField(
        athleteProfileId: string,
        formFieldId: string,
        relations?: string[],
    ): Promise<FormResponse | null> {
        return this.repository.findOne({
            where: {
                athleteProfile: { id: athleteProfileId } as any,
                formField: { id: formFieldId } as any,
            },
            relations: relations as any,
        });
    }

    /**
     * Find all of an athlete's responses for a specific form.
     * Results are ordered by field display order to match the form layout.
     */
    async findByAthleteAndForm(
        athleteProfileId: string,
        formId: string,
        relations?: string[],
    ): Promise<FormResponse[]> {
        const qb = this.repository
            .createQueryBuilder('response')
            .leftJoinAndSelect('response.formField', 'formField')
            .leftJoinAndSelect('formField.form', 'form')
            .leftJoin('response.athleteProfile', 'athlete')
            .where('athlete.id = :athleteProfileId', { athleteProfileId })
            .andWhere('form.id = :formId', { formId })
            .orderBy('formField.displayOrder', 'ASC');

        if (relations && relations.length > 0) {
            const skipRelations = new Set(['formField', 'formField.form']);
            relations
                .filter((r) => !skipRelations.has(r))
                .forEach((relation) => {
                    qb.leftJoinAndSelect(`response.${relation}`, relation);
                });
        }

        return qb.getMany();
    }

    /**
     * Find responses that include a file upload (filePath IS NOT NULL)
     */
    async findWithFiles(relations?: string[]): Promise<FormResponse[]> {
        const qb = this.repository
            .createQueryBuilder('response')
            .where('response.filePath IS NOT NULL')
            .orderBy('response.createdAt', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`response.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find an athlete's responses that include a file upload
     */
    async findByAthleteWithFiles(athleteProfileId: string, relations?: string[]): Promise<FormResponse[]> {
        const qb = this.repository
            .createQueryBuilder('response')
            .leftJoin('response.athleteProfile', 'athlete')
            .where('athlete.id = :athleteProfileId', { athleteProfileId })
            .andWhere('response.filePath IS NOT NULL')
            .orderBy('response.createdAt', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`response.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Count responses by athlete
     */
    async countByAthleteProfile(athleteProfileId: string): Promise<number> {
        return this.count({ athleteProfile: { id: athleteProfileId } } as any);
    }

    /**
     * Count responses by form field
     */
    async countByFormField(formFieldId: string): Promise<number> {
        return this.count({ formField: { id: formFieldId } } as any);
    }

    /**
     * Count all responses for a form (across all athletes and fields)
     */
    async countByForm(formId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('response')
            .leftJoin('response.formField', 'formField')
            .leftJoin('formField.form', 'form')
            .where('form.id = :formId', { formId })
            .getCount();
    }

    /**
     * Count unique athletes who have submitted at least one response for a form
     */
    async countUniqueAthletesByForm(formId: string): Promise<number> {
        const result = await this.repository
            .createQueryBuilder('response')
            .leftJoin('response.formField', 'formField')
            .leftJoin('formField.form', 'form')
            .where('form.id = :formId', { formId })
            .select('COUNT(DISTINCT response.athleteProfileId)', 'count')
            .getRawOne();

        return parseInt(result?.count || '0', 10);
    }

    /**
     * Check whether an athlete has already responded to a specific form field
     */
    async hasAthleteRespondedToField(athleteProfileId: string, formFieldId: string): Promise<boolean> {
        const count = await this.repository.count({
            where: {
                athleteProfile: { id: athleteProfileId } as any,
                formField: { id: formFieldId } as any,
            },
        });
        return count > 0;
    }

    /**
     * Check whether an athlete has completed all required fields of a form.
     *
     * This implementation uses two separate COUNT queries on the correct entity
     * paths. The required-field count uses a sub-join through formField -> form,
     * staying within the FormResponse repository's entity graph (FormField is
     * reachable via response.formField.form). If needed in the future, extract
     * the field count to FormFieldRepository.countRequiredByForm() instead.
     */
    async hasAthleteCompletedForm(athleteProfileId: string, formId: string): Promise<boolean> {
        // Count required fields for this form
        const requiredFieldsCount = await this.repository
            .createQueryBuilder('response')
            .leftJoin('response.formField', 'formField')
            .leftJoin('formField.form', 'form')
            .select('COUNT(DISTINCT formField.id)', 'count')
            .where('form.id = :formId', { formId })
            .andWhere('formField.isRequired = :isRequired', { isRequired: true })
            .getRawOne()
            .then((r) => parseInt(r?.count || '0', 10));

        if (requiredFieldsCount === 0) {
            return false;
        }

        // Count responses this athlete has submitted for the required fields
        const responsesCount = await this.repository
            .createQueryBuilder('response')
            .leftJoin('response.formField', 'formField')
            .leftJoin('formField.form', 'form')
            .leftJoin('response.athleteProfile', 'athlete')
            .where('athlete.id = :athleteProfileId', { athleteProfileId })
            .andWhere('form.id = :formId', { formId })
            .andWhere('formField.isRequired = :isRequired', { isRequired: true })
            .getCount();

        return responsesCount >= requiredFieldsCount;
    }

    /**
     * Hard-delete all responses an athlete submitted for a specific form
     */
    async deleteByAthleteAndForm(athleteProfileId: string, formId: string): Promise<number> {
        const responses = await this.findByAthleteAndForm(athleteProfileId, formId);

        if (responses.length === 0) {
            return 0;
        }

        const result = await this.repository
            .createQueryBuilder()
            .delete()
            .where('id IN (:...ids)', { ids: responses.map((r) => r.id) })
            .execute();

        return result.affected || 0;
    }
}
