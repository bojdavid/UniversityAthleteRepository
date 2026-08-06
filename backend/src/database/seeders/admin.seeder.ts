import { DataSource } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { AdminProfile } from '../../sports-administrators/entities/admin-profile.entity';
import { UserRole, AccountStatus } from '../../common/entities/base.entity';
import * as bcrypt from 'bcrypt';

export const seedAdmin = async (dataSource: DataSource): Promise<void> => {
    const userRepository = dataSource.getRepository(User);
    const adminProfileRepository = dataSource.getRepository(AdminProfile);

    const adminEmail = 'admin@university.edu.ng';
    const adminPassword = 'Admin@1234';

    const existing = await userRepository.findOneBy({ email: adminEmail });
    if (existing) {
        console.log(`   ℹ️  Admin user already exists: ${adminEmail}`);
        return;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    const user = userRepository.create({
        email: adminEmail,
        passwordHash: hashedPassword,
        role: UserRole.SPORTS_ADMIN,
        accountStatus: AccountStatus.ACTIVE,
        emailVerified: true,
    });

    const savedUser = await userRepository.save(user);

    const adminProfile = adminProfileRepository.create({
        user: savedUser,
        firstName: 'System',
        lastName: 'Administrator',
        staffId: 'STAFF/ADMIN/001',
        position: 'Sports Administrator',
        isActive: true,
    });

    await adminProfileRepository.save(adminProfile);

    console.log(`   ✅ Default admin created:`);
    console.log(`      Email:    ${adminEmail}`);
    console.log(`      Password: ${adminPassword}`);
    console.log(`      ⚠️  Change this password after first login!`);
};
