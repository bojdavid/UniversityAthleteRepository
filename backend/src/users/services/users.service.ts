import { Injectable, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { UserRepository } from '../repositories/user.repository';
import { AdminProfileRepository } from '../../sports-administrators/repositories/admin-profile.repository';
import { CreateAdminRequestDto } from '../dto/create-admin-request.dto';
import { UserRole, AccountStatus } from '../../common/entities/base.entity';
import * as bcrypt from 'bcrypt';
import { UpdateUserDto } from '../dto/update-user.dto';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { User } from '../entities/user.entity';
import { CloudinaryService } from '../../cloudinary/cloudinary.service';

@Injectable()
export class UsersService {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly adminProfileRepository: AdminProfileRepository,
        private readonly dataSource: DataSource,
        private readonly cloudinaryService: CloudinaryService,
    ) {}

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResultDto<User>> {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.userRepository.getRepository();
        const query = repo.createQueryBuilder('user')
            .leftJoinAndSelect('user.athleteProfile', 'athleteProfile')
            .leftJoinAndSelect('user.coachProfile', 'coachProfile')
            .leftJoinAndSelect('user.adminProfile', 'adminProfile')
            .where('user.deletedAt IS NULL');

        if (search) {
            query.andWhere(
                `(user.email ILIKE :search
                  OR athleteProfile.firstName ILIKE :search
                  OR athleteProfile.lastName ILIKE :search
                  OR CONCAT(athleteProfile.firstName, ' ', athleteProfile.lastName) ILIKE :search
                  OR coachProfile.firstName ILIKE :search
                  OR coachProfile.lastName ILIKE :search
                  OR CONCAT(coachProfile.firstName, ' ', coachProfile.lastName) ILIKE :search
                  OR adminProfile.firstName ILIKE :search
                  OR adminProfile.lastName ILIKE :search
                  OR CONCAT(adminProfile.firstName, ' ', adminProfile.lastName) ILIKE :search
                  OR CAST(user.role AS text) ILIKE :roleSearch
                  OR CAST(user.accountStatus AS text) ILIKE :search
                  OR (CASE WHEN user.accountStatus = 'pending_verification' THEN 'unverified pending_verification' ELSE CAST(user.accountStatus AS text) END) ILIKE :search)`,
                { search: `%${search}%`, roleSearch: `%${search.trim().replace(/\s+/g, '_')}%` }
            );
        }

        const [data, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('user.createdAt', 'DESC')
            .getManyAndCount();

        // Omit sensitive password hashes before returning
        data.forEach(u => {
            delete (u as any).passwordHash;
        });

        return {
            data,
            meta: { total, limit, offset },
        };
    }

    async findById(id: string): Promise<User> {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        (user as any).passwordHash = undefined;
        return user;
    }

    async createAdmin(dto: CreateAdminRequestDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const userRepo = this.userRepository.getRepository(manager);
            const adminRepo = this.adminProfileRepository.getRepository(manager);

            const existingUser = await userRepo.findOne({ where: { email: dto.user.email } });
            if (existingUser) {
                throw new ConflictException('User with this email already exists');
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(dto.user.passwordHash, salt);

            const user = userRepo.create({
                ...dto.user,
                passwordHash: hashedPassword,
                role: dto.user.role || UserRole.SPORTS_ADMIN,
                accountStatus: dto.user.accountStatus || AccountStatus.ACTIVE,
            });

            const savedUser = await userRepo.save(user);

            const adminProfile = adminRepo.create({
                ...dto.profile,
                user: savedUser,
                isActive: true,
            });

            await adminRepo.save(adminProfile);

            (savedUser as any).passwordHash = undefined;
            return savedUser;
        });
    }

    async updateAdmin(id: string, updateAdminDto: any) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const adminRepo = this.adminProfileRepository.getRepository(manager);
            const adminProfile = await adminRepo.findOne({ where: { id }, relations: { user: true } });
            
            if (!adminProfile) {
                throw new NotFoundException('Admin profile not found');
            }

            Object.assign(adminProfile, updateAdminDto);
            return adminRepo.save(adminProfile);
        });
    }

    async changeAccountStatus(userId: string, status: AccountStatus) {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        user.accountStatus = status;
        await this.userRepository.save(user);
        
        return { success: true, message: `Account status changed to ${status}` };
    }

    async resetPassword(userId: string, newPasswordPlain: string) {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const salt = await bcrypt.genSalt(10);
        user.passwordHash = await bcrypt.hash(newPasswordPlain, salt);
        await this.userRepository.save(user);

        return { success: true, message: 'Password reset successfully' };
    }

    async changeRole(userId: string, newRole: UserRole) {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        user.role = newRole;
        await this.userRepository.save(user);

        return { success: true, message: `Role changed to ${newRole}` };
    }

    async softDeleteUser(userId: string) {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        await this.userRepository.softDelete(userId);
        return { message: 'User deleted successfully' };
    }

    async uploadProfileImage(userId: string, file: Express.Multer.File) {
        if (!file) {
            throw new BadRequestException('No file provided');
        }

        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        // Upload to Cloudinary
        const result = await this.cloudinaryService.uploadImage(file);

        // Delete old image if it exists
        if (user.profileImagePublicId) {
            await this.cloudinaryService.deleteImage(user.profileImagePublicId);
        }

        // Update user record
        user.profileImageUrl = result.secure_url;
        user.profileImagePublicId = result.public_id;
        
        await this.userRepository.getRepository().save(user);

        return { 
            message: 'Profile image uploaded successfully',
            profileImageUrl: user.profileImageUrl 
        };
    }
}
