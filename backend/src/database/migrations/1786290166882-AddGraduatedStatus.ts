import { MigrationInterface, QueryRunner } from "typeorm";

export class AddGraduatedStatus1786290166882 implements MigrationInterface {
    name = 'AddGraduatedStatus1786290166882'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TYPE "public"."athlete_sports_status_enum" ADD VALUE 'graduated'`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email")`);
        await queryRunner.query(`CREATE TYPE "public"."athlete_sports_status_enum_old" AS ENUM('active', 'left', 'suspended')`);
        await queryRunner.query(`ALTER TABLE "athlete_sports" ALTER COLUMN "status" TYPE "public"."athlete_sports_status_enum_old" USING "status"::"text"::"public"."athlete_sports_status_enum_old"`);
        await queryRunner.query(`DROP TYPE "public"."athlete_sports_status_enum"`);
        await queryRunner.query(`ALTER TYPE "public"."athlete_sports_status_enum_old" RENAME TO "athlete_sports_status_enum"`);
    }

}
