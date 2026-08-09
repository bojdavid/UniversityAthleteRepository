import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UserRepository } from './repositories/user.repository';
import { UsersService } from './services/users.service';
import { UsersController } from './controllers/users.controller';
import { AdminProfile } from '../sports-administrators/entities/admin-profile.entity';
import { CloudinaryModule } from '../cloudinary/cloudinary.module';
import { AdminProfileRepository } from '../sports-administrators/repositories/admin-profile.repository';

@Module({
    imports: [
        TypeOrmModule.forFeature([User, AdminProfile]),
        CloudinaryModule,
    ],
    controllers: [UsersController],
    providers: [UserRepository, UsersService, AdminProfileRepository],
    exports: [UsersService, UserRepository],
})
export class UsersModule {}
