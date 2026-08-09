import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProfileImageToUser1786302073562 implements MigrationInterface {
    name = 'AddProfileImageToUser1786302073562'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_0bca91b0e9feb97c1ec48b3096"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_d512cfdf30f8560f6e46c7e50b"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_80feaa8de0f4171a44d7ae2222"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_8851e84eefe03f48569dfeda33"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_a8a12b5c0be470e3a8935c8fc1"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_2a18c8e4339f37c43e4f18f774"`);
        await queryRunner.query(`ALTER TABLE "athlete_profiles" DROP CONSTRAINT "CHK_c6fdb3a11fcaf2141fb981f6a7"`);
        await queryRunner.query(`ALTER TABLE "admin_profiles" DROP COLUMN "profile_photo"`);
        await queryRunner.query(`ALTER TABLE "coach_profiles" DROP COLUMN "profile_photo"`);
        await queryRunner.query(`ALTER TABLE "athlete_profiles" DROP COLUMN "profile_photo"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "profile_image_url" character varying(255)`);
        await queryRunner.query(`ALTER TABLE "users" ADD "profile_image_public_id" character varying(255)`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_8fb0917b567cf77eff80e7d717" ON "admin_profiles" ("staff_id") WHERE "deleted_at" IS NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_0ef78154ec2da6ffe7425b77bb" ON "coach_profiles" ("staff_id") WHERE "deleted_at" IS NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_cb96fd45179240634b439aeb41" ON "captain_histories" ("sport_id") WHERE "is_current" = true`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_0c1d0e8a3d617ec2258ff156bf" ON "athlete_profiles" ("public_verification_id") WHERE "deleted_at" IS NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_63d7d2d080328727ff89af5398" ON "athlete_profiles" ("matric_number") WHERE "deleted_at" IS NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_7fdbf1baeb91b6f822b5d57e19" ON "users" ("email") WHERE "deleted_at" IS NULL`);
        await queryRunner.query(`ALTER TABLE "athlete_profiles" ADD CONSTRAINT "CHK_cfa4aaf99139b3c26d700524e8" CHECK ("year_of_entry" >= 1900 AND "year_of_entry" <= EXTRACT(YEAR FROM CURRENT_DATE) + 1)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "athlete_profiles" DROP CONSTRAINT "CHK_cfa4aaf99139b3c26d700524e8"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_7fdbf1baeb91b6f822b5d57e19"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_63d7d2d080328727ff89af5398"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_0c1d0e8a3d617ec2258ff156bf"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_cb96fd45179240634b439aeb41"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_0ef78154ec2da6ffe7425b77bb"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_8fb0917b567cf77eff80e7d717"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "profile_image_public_id"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "profile_image_url"`);
        await queryRunner.query(`ALTER TABLE "athlete_profiles" ADD "profile_photo" character varying(500)`);
        await queryRunner.query(`ALTER TABLE "coach_profiles" ADD "profile_photo" character varying(500)`);
        await queryRunner.query(`ALTER TABLE "admin_profiles" ADD "profile_photo" character varying(500)`);
        await queryRunner.query(`ALTER TABLE "athlete_profiles" ADD CONSTRAINT "CHK_c6fdb3a11fcaf2141fb981f6a7" CHECK (((year_of_entry >= 1900) AND ((year_of_entry)::numeric <= (EXTRACT(year FROM CURRENT_DATE) + (1)::numeric))))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_2a18c8e4339f37c43e4f18f774" ON "users" ("email") WHERE (deleted_at IS NULL)`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_a8a12b5c0be470e3a8935c8fc1" ON "athlete_profiles" ("matric_number") WHERE (deleted_at IS NULL)`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_8851e84eefe03f48569dfeda33" ON "athlete_profiles" ("public_verification_id") WHERE (deleted_at IS NULL)`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_80feaa8de0f4171a44d7ae2222" ON "captain_histories" ("sport_id") WHERE (is_current = true)`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_d512cfdf30f8560f6e46c7e50b" ON "coach_profiles" ("staff_id") WHERE (deleted_at IS NULL)`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_0bca91b0e9feb97c1ec48b3096" ON "admin_profiles" ("staff_id") WHERE (deleted_at IS NULL)`);
    }

}
