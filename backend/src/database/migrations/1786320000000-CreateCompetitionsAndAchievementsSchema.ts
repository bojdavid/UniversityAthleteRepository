import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCompetitionsAndAchievementsSchema1786320000000 implements MigrationInterface {
    name = 'CreateCompetitionsAndAchievementsSchema1786320000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // 1. Create competition_types table
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "competition_types" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "deleted_at" TIMESTAMP WITH TIME ZONE,
                "name" character varying(100) NOT NULL,
                "code" character varying(50) NOT NULL,
                "description" text,
                "is_active" boolean NOT NULL DEFAULT true,
                CONSTRAINT "PK_competition_types_id" PRIMARY KEY ("id"),
                CONSTRAINT "UQ_competition_types_code" UNIQUE ("code")
            )
        `);

        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_competition_types_code" ON "competition_types" ("code")`);

        // 2. Seed initial competition types
        await queryRunner.query(`
            INSERT INTO "competition_types" ("name", "code", "description", "is_active")
            VALUES 
                ('Nigerian University Games Association', 'NUGA', 'National multi-sport university games', true),
                ('International University Sports Federation', 'FISU', 'World university championship and games', true),
                ('West African University Games', 'WAUG', 'West African sub-regional university tournament', true),
                ('National Championships & Festivals', 'NATIONALS', 'National senior and junior sports festivals and trials', true),
                ('Inter-Faculty Games', 'INTERFACULTY', 'Intramural competition between university faculties', true),
                ('Inter-Hall Games', 'INTERHALL', 'Intramural tournament between student halls of residence', true),
                ('Bilateral & Invitational Games', 'BILATERALS', 'Friendlies, dual meets and invitational contests with other institutions', true),
                ('Other Tournaments', 'OTHER', 'Other varsity fixtures, qualifiers, and specialized cups', true)
            ON CONFLICT ("code") DO NOTHING;
        `);

        // 3. Create competition_criteria table
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "competition_criteria" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "deleted_at" TIMESTAMP WITH TIME ZONE,
                "name" character varying(255) NOT NULL,
                "competition_type_id" uuid NOT NULL,
                "sport_id" uuid NOT NULL,
                "competition_level_id" uuid,
                "competition_category_id" uuid,
                "year" integer NOT NULL,
                "month" integer,
                "start_date" date,
                "end_date" date,
                "location" character varying(255),
                "description" text,
                "is_active" boolean NOT NULL DEFAULT true,
                "created_by" uuid,
                "updated_by" uuid,
                CONSTRAINT "PK_competition_criteria_id" PRIMARY KEY ("id"),
                CONSTRAINT "FK_competition_criteria_type" FOREIGN KEY ("competition_type_id") REFERENCES "competition_types"("id") ON DELETE RESTRICT,
                CONSTRAINT "FK_competition_criteria_sport" FOREIGN KEY ("sport_id") REFERENCES "sports"("id") ON DELETE RESTRICT,
                CONSTRAINT "FK_competition_criteria_level" FOREIGN KEY ("competition_level_id") REFERENCES "competition_levels"("id") ON DELETE SET NULL,
                CONSTRAINT "FK_competition_criteria_category" FOREIGN KEY ("competition_category_id") REFERENCES "competition_categories"("id") ON DELETE SET NULL,
                CONSTRAINT "FK_competition_criteria_created_by" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL,
                CONSTRAINT "FK_competition_criteria_updated_by" FOREIGN KEY ("updated_by") REFERENCES "users"("id") ON DELETE SET NULL
            )
        `);

        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_competition_criteria_sport" ON "competition_criteria" ("sport_id")`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_competition_criteria_type" ON "competition_criteria" ("competition_type_id")`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_competition_criteria_year" ON "competition_criteria" ("year")`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_competition_criteria_is_active" ON "competition_criteria" ("is_active")`);

        // 4. Update competitions table
        await queryRunner.query(`ALTER TABLE "competitions" ADD COLUMN IF NOT EXISTS "competition_criteria_id" uuid`);
        await queryRunner.query(`ALTER TABLE "competitions" ADD COLUMN IF NOT EXISTS "competition_type_id" uuid`);
        await queryRunner.query(`ALTER TABLE "competitions" ADD COLUMN IF NOT EXISTS "year" integer`);
        await queryRunner.query(`ALTER TABLE "competitions" ADD COLUMN IF NOT EXISTS "month" integer`);

        await queryRunner.query(`
            DO $$
            BEGIN
                IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'FK_competitions_competition_criteria') THEN
                    ALTER TABLE "competitions" ADD CONSTRAINT "FK_competitions_competition_criteria" 
                    FOREIGN KEY ("competition_criteria_id") REFERENCES "competition_criteria"("id") ON DELETE SET NULL;
                END IF;
                IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'FK_competitions_competition_type') THEN
                    ALTER TABLE "competitions" ADD CONSTRAINT "FK_competitions_competition_type" 
                    FOREIGN KEY ("competition_type_id") REFERENCES "competition_types"("id") ON DELETE SET NULL;
                END IF;
            END $$;
        `);

        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_competitions_criteria" ON "competitions" ("competition_criteria_id")`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_competitions_type" ON "competitions" ("competition_type_id")`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_competitions_year" ON "competitions" ("year")`);

        // 5. Update achievements table
        await queryRunner.query(`ALTER TABLE "achievements" ADD COLUMN IF NOT EXISTS "competition_criteria_id" uuid`);
        await queryRunner.query(`ALTER TABLE "achievements" ADD COLUMN IF NOT EXISTS "sport_id" uuid`);
        await queryRunner.query(`ALTER TABLE "achievements" ADD COLUMN IF NOT EXISTS "medal_result" character varying(50)`);
        await queryRunner.query(`ALTER TABLE "achievements" ADD COLUMN IF NOT EXISTS "year" integer`);
        await queryRunner.query(`ALTER TABLE "achievements" ADD COLUMN IF NOT EXISTS "month" integer`);

        await queryRunner.query(`
            DO $$
            BEGIN
                IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'FK_achievements_competition_criteria') THEN
                    ALTER TABLE "achievements" ADD CONSTRAINT "FK_achievements_competition_criteria" 
                    FOREIGN KEY ("competition_criteria_id") REFERENCES "competition_criteria"("id") ON DELETE SET NULL;
                END IF;
                IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'FK_achievements_sport') THEN
                    ALTER TABLE "achievements" ADD CONSTRAINT "FK_achievements_sport" 
                    FOREIGN KEY ("sport_id") REFERENCES "sports"("id") ON DELETE SET NULL;
                END IF;
            END $$;
        `);

        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_achievements_criteria" ON "achievements" ("competition_criteria_id")`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_achievements_sport" ON "achievements" ("sport_id")`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_achievements_medal_result" ON "achievements" ("medal_result")`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_achievements_year" ON "achievements" ("year")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_achievements_year"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_achievements_medal_result"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_achievements_sport"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_achievements_criteria"`);
        await queryRunner.query(`ALTER TABLE "achievements" DROP CONSTRAINT IF EXISTS "FK_achievements_sport"`);
        await queryRunner.query(`ALTER TABLE "achievements" DROP CONSTRAINT IF EXISTS "FK_achievements_competition_criteria"`);
        await queryRunner.query(`ALTER TABLE "achievements" DROP COLUMN IF EXISTS "month"`);
        await queryRunner.query(`ALTER TABLE "achievements" DROP COLUMN IF EXISTS "year"`);
        await queryRunner.query(`ALTER TABLE "achievements" DROP COLUMN IF EXISTS "medal_result"`);
        await queryRunner.query(`ALTER TABLE "achievements" DROP COLUMN IF EXISTS "sport_id"`);
        await queryRunner.query(`ALTER TABLE "achievements" DROP COLUMN IF EXISTS "competition_criteria_id"`);

        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_competitions_year"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_competitions_type"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_competitions_criteria"`);
        await queryRunner.query(`ALTER TABLE "competitions" DROP CONSTRAINT IF EXISTS "FK_competitions_competition_type"`);
        await queryRunner.query(`ALTER TABLE "competitions" DROP CONSTRAINT IF EXISTS "FK_competitions_competition_criteria"`);
        await queryRunner.query(`ALTER TABLE "competitions" DROP COLUMN IF EXISTS "month"`);
        await queryRunner.query(`ALTER TABLE "competitions" DROP COLUMN IF EXISTS "year"`);
        await queryRunner.query(`ALTER TABLE "competitions" DROP COLUMN IF EXISTS "competition_type_id"`);
        await queryRunner.query(`ALTER TABLE "competitions" DROP COLUMN IF EXISTS "competition_criteria_id"`);

        await queryRunner.query(`DROP TABLE IF EXISTS "competition_criteria"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "competition_types"`);
    }
}
