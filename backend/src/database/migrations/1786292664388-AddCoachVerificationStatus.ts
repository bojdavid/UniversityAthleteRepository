import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCoachVerificationStatus1786292664388 implements MigrationInterface {
    name = 'AddCoachVerificationStatus1786292664388'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."coach_profiles_verification_status_enum" AS ENUM('pending', 'approved', 'rejected')`);
        await queryRunner.query(`ALTER TABLE "coach_profiles" ADD "verification_status" "public"."coach_profiles_verification_status_enum" NOT NULL DEFAULT 'pending'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "coach_profiles" DROP COLUMN "verification_status"`);
        await queryRunner.query(`DROP TYPE "public"."coach_profiles_verification_status_enum"`);
    }

}
