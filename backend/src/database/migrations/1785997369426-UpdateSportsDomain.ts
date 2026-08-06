import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateSportsDomain1785997369426 implements MigrationInterface {
    name = 'UpdateSportsDomain1785997369426'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Athlete sports changes
        await queryRunner.query(`ALTER TABLE "athlete_sports" RENAME COLUMN "jersey_number" TO "status"`);
        await queryRunner.query(`ALTER TABLE "athlete_sports" DROP COLUMN "status"`);
        await queryRunner.query(`CREATE TYPE "public"."athlete_sports_status_enum" AS ENUM('active', 'left', 'suspended')`);
        await queryRunner.query(`ALTER TABLE "athlete_sports" ADD "status" "public"."athlete_sports_status_enum" NOT NULL DEFAULT 'active'`);
        
        // Coach sports changes
        await queryRunner.query(`ALTER TABLE "coach_sports" ADD "start_date" TIMESTAMP WITH TIME ZONE`);
        await queryRunner.query(`UPDATE "coach_sports" SET "start_date" = "assigned_at"`);
        await queryRunner.query(`ALTER TABLE "coach_sports" ALTER COLUMN "start_date" SET NOT NULL`);
        
        await queryRunner.query(`ALTER TABLE "coach_sports" ADD "end_date" TIMESTAMP WITH TIME ZONE`);
        await queryRunner.query(`UPDATE "coach_sports" SET "end_date" = "removed_at"`);
        
        await queryRunner.query(`ALTER TABLE "coach_sports" ADD "is_active" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`UPDATE "coach_sports" SET "is_active" = false WHERE "end_date" IS NOT NULL`);
        
        await queryRunner.query(`ALTER TABLE "coach_sports" DROP COLUMN "removed_at"`);
        await queryRunner.query(`ALTER TABLE "coach_sports" DROP COLUMN "assigned_at"`);
        
        await queryRunner.query(`CREATE UNIQUE INDEX "idx_one_active_coach_per_sport" ON "coach_sports" ("sport_id") WHERE is_active = true`);

        // Sports changes
        await queryRunner.query(`ALTER TABLE "sports" ADD "slug" character varying(255) DEFAULT ''`);
        await queryRunner.query(`UPDATE "sports" SET "slug" = LOWER(REPLACE("name", ' ', '-'))`);
        await queryRunner.query(`ALTER TABLE "sports" ALTER COLUMN "slug" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "sports" ALTER COLUMN "slug" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "sports" ADD CONSTRAINT "UQ_be96c1d313b6d198a17b08f4c63" UNIQUE ("slug")`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_be96c1d313b6d198a17b08f4c6" ON "sports" ("slug")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_be96c1d313b6d198a17b08f4c6"`);
        await queryRunner.query(`DROP INDEX "public"."idx_one_active_coach_per_sport"`);
        await queryRunner.query(`ALTER TABLE "athlete_sports" DROP COLUMN "status"`);
        await queryRunner.query(`DROP TYPE "public"."athlete_sports_status_enum"`);
        await queryRunner.query(`ALTER TABLE "athlete_sports" ADD "status" character varying(50)`);
        await queryRunner.query(`ALTER TABLE "sports" DROP CONSTRAINT "UQ_be96c1d313b6d198a17b08f4c63"`);
        await queryRunner.query(`ALTER TABLE "sports" DROP COLUMN "slug"`);
        await queryRunner.query(`ALTER TABLE "coach_sports" DROP COLUMN "is_active"`);
        await queryRunner.query(`ALTER TABLE "coach_sports" DROP COLUMN "end_date"`);
        await queryRunner.query(`ALTER TABLE "coach_sports" DROP COLUMN "start_date"`);
        await queryRunner.query(`ALTER TABLE "coach_sports" ADD "assigned_at" TIMESTAMP WITH TIME ZONE NOT NULL`);
        await queryRunner.query(`ALTER TABLE "coach_sports" ADD "removed_at" TIMESTAMP WITH TIME ZONE`);
        await queryRunner.query(`ALTER TABLE "athlete_sports" RENAME COLUMN "status" TO "jersey_number"`);
    }

}
