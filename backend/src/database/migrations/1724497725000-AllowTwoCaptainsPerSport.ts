import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Drop the partial unique index that enforced a single current captain per sport.
 * The application now enforces a maximum of 2 current captains per sport in
 * CoachCaptainsService.assignCaptain().
 */
export class AllowTwoCaptainsPerSport1724497725000 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        // Drop the partial unique index created by TypeORM from the @Index decorator
        await queryRunner.query(`
            DROP INDEX IF EXISTS "IDX_captain_histories_sport_is_current";
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Re-create the original one-captain-per-sport constraint if needed
        await queryRunner.query(`
            CREATE UNIQUE INDEX IF NOT EXISTS "IDX_captain_histories_sport_is_current"
            ON "captain_histories" ("sport_id")
            WHERE "is_current" = true;
        `);
    }
}
