import { MigrationInterface, QueryRunner } from "typeorm";

export class AddSocialHandlesToProfiles1786304809769 implements MigrationInterface {
    name = 'AddSocialHandlesToProfiles1786304809769'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "coach_profiles" ADD "social_handles" jsonb`);
        await queryRunner.query(`ALTER TABLE "athlete_profiles" ADD "social_handles" jsonb`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "athlete_profiles" DROP COLUMN "social_handles"`);
        await queryRunner.query(`ALTER TABLE "coach_profiles" DROP COLUMN "social_handles"`);
    }

}
