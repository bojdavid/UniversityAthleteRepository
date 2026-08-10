import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRegistrationFormTargets1786310406693 implements MigrationInterface {
    name = 'AddRegistrationFormTargets1786310406693'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "form_fields" DROP CONSTRAINT "FK_0fb585c044dd76497ffbd58476e"`);
        await queryRunner.query(`ALTER TABLE "form_fields" RENAME COLUMN "field_type_id" TO "field_type"`);
        await queryRunner.query(`CREATE TABLE "registration_form_targets" ("form_id" uuid NOT NULL, "athlete_id" uuid NOT NULL, CONSTRAINT "PK_00a3ee2bb099dee14e6647328a2" PRIMARY KEY ("form_id", "athlete_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_d12ab07cabbf45bb15879eabad" ON "registration_form_targets" ("form_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_5dce251cac602f565738a9945c" ON "registration_form_targets" ("athlete_id") `);
        await queryRunner.query(`ALTER TABLE "registration_forms" ADD "is_for_all_athletes" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`ALTER TABLE "form_fields" DROP COLUMN "field_type"`);
        await queryRunner.query(`CREATE TYPE "public"."form_fields_field_type_enum" AS ENUM('TEXT', 'NUMBER', 'DATE', 'SELECT', 'CHECKBOX', 'RADIO')`);
        await queryRunner.query(`ALTER TABLE "form_fields" ADD "field_type" "public"."form_fields_field_type_enum" NOT NULL DEFAULT 'TEXT'`);
        await queryRunner.query(`ALTER TABLE "registration_form_targets" ADD CONSTRAINT "FK_d12ab07cabbf45bb15879eabadb" FOREIGN KEY ("form_id") REFERENCES "registration_forms"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "registration_form_targets" ADD CONSTRAINT "FK_5dce251cac602f565738a9945c4" FOREIGN KEY ("athlete_id") REFERENCES "athlete_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "registration_form_targets" DROP CONSTRAINT "FK_5dce251cac602f565738a9945c4"`);
        await queryRunner.query(`ALTER TABLE "registration_form_targets" DROP CONSTRAINT "FK_d12ab07cabbf45bb15879eabadb"`);
        await queryRunner.query(`ALTER TABLE "form_fields" DROP COLUMN "field_type"`);
        await queryRunner.query(`DROP TYPE "public"."form_fields_field_type_enum"`);
        await queryRunner.query(`ALTER TABLE "form_fields" ADD "field_type" uuid`);
        await queryRunner.query(`ALTER TABLE "registration_forms" DROP COLUMN "is_for_all_athletes"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_5dce251cac602f565738a9945c"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_d12ab07cabbf45bb15879eabad"`);
        await queryRunner.query(`DROP TABLE "registration_form_targets"`);
        await queryRunner.query(`ALTER TABLE "form_fields" RENAME COLUMN "field_type" TO "field_type_id"`);
        await queryRunner.query(`ALTER TABLE "form_fields" ADD CONSTRAINT "FK_0fb585c044dd76497ffbd58476e" FOREIGN KEY ("field_type_id") REFERENCES "form_field_types"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

}
