import dataSource from '../../../data-source';
import { seedAdmin } from './admin.seeder';
import { seedFaculties } from './faculty.seeder';
import { seedDepartments } from './department.seeder';
import { seedSports } from './sport.seeder';
import { seedDocumentTypes } from './document-type.seeder';
import { seedAchievementTypes } from './achievement-type.seeder';
import { seedCompetitionCategories } from './competition-category.seeder';
import { seedCompetitionLevels } from './competition-level.seeder';
import { seedCompetitionTypes } from './competition-type.seeder';
import { seedCompetitionCriteria } from './competition-criteria.seeder';

const runSeeders = async (): Promise<void> => {
    console.log('🚀 Initializing DataSource...');
    await dataSource.initialize();
    console.log('🔄 Synchronizing schema tables...');
    await dataSource.synchronize();

    const queryRunner = dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
        console.log('🌱 Seeding Default Admin...');
        await seedAdmin(dataSource);
        console.log('✅ Admin seeded');

        console.log('🌱 Seeding Faculties...');
        await seedFaculties(dataSource);
        console.log('✅ Faculties seeded');

        console.log('🌱 Seeding Departments...');
        await seedDepartments(dataSource);
        console.log('✅ Departments seeded');

        console.log('🌱 Seeding Sports...');
        await seedSports(dataSource);
        console.log('✅ Sports seeded');

        console.log('🌱 Seeding Document Types...');
        await seedDocumentTypes(dataSource);
        console.log('✅ Document Types seeded');

        console.log('🌱 Seeding Achievement Types...');
        await seedAchievementTypes(dataSource);
        console.log('✅ Achievement Types seeded');

        console.log('🌱 Seeding Competition Categories...');
        await seedCompetitionCategories(dataSource);
        console.log('✅ Competition Categories seeded');

        console.log('🌱 Seeding Competition Levels...');
        await seedCompetitionLevels(dataSource);
        console.log('✅ Competition Levels seeded');

        console.log('🌱 Seeding Competition Types...');
        await seedCompetitionTypes(dataSource);
        console.log('✅ Competition Types seeded');

        console.log('🌱 Seeding Competition Criteria...');
        await seedCompetitionCriteria(dataSource);
        console.log('✅ Competition Criteria seeded');

        await queryRunner.commitTransaction();
        console.log('\n🎉 Database seeded successfully.');
    } catch (error) {
        console.error('\n❌ Seeding failed. Rolling back transaction...', error);
        await queryRunner.rollbackTransaction();
        process.exitCode = 1;
    } finally {
        await queryRunner.release();
        if (dataSource.isInitialized) {
            await dataSource.destroy();
        }
    }
};

runSeeders();
