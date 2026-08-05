import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegistrationFormsController } from './controllers/registration-forms.controller';
import { RegistrationFormsService } from './services/registration-forms.service';
import { RegistrationFormRepository } from './repositories/registration-form.repository';
import { CoachProfileRepository } from '../coaches/repositories/coach-profile.repository';
import { UserRepository } from '../users/repositories/user.repository';
import { RegistrationForm } from './entities/registration-form.entity';
import { CoachProfile } from '../coaches/entities/coach-profile.entity';
import { User } from '../users/entities/user.entity';

@Module({
    imports: [TypeOrmModule.forFeature([RegistrationForm, CoachProfile, User])],
    controllers: [RegistrationFormsController],
    providers: [RegistrationFormsService, RegistrationFormRepository, CoachProfileRepository, UserRepository],
    exports: [RegistrationFormsService, RegistrationFormRepository],
})
export class RegistrationFormsModule {}
