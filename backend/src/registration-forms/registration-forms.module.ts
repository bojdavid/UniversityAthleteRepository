import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegistrationFormsController } from './controllers/registration-forms.controller';
import { RegistrationFormsService } from './services/registration-forms.service';
import { FormResponsesService } from './services/form-responses.service';
import { RegistrationFormRepository } from './repositories/registration-form.repository';
import { FormResponseRepository } from './repositories/form-response.repository';
import { CoachProfileRepository } from '../coaches/repositories/coach-profile.repository';
import { UserRepository } from '../users/repositories/user.repository';
import { RegistrationForm } from './entities/registration-form.entity';
import { CoachProfile } from '../coaches/entities/coach-profile.entity';
import { User } from '../users/entities/user.entity';
import { FormResponse } from './entities/form-response.entity';
import { FormField } from './entities/form-field.entity';
import { AthleteProfile } from '../athletes/entities/athlete-profile.entity';
import { AthletesModule } from '../athletes/athletes.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            RegistrationForm,
            FormField,
            CoachProfile,
            User,
            FormResponse,
            AthleteProfile,
        ]),
        AthletesModule,
    ],
    controllers: [RegistrationFormsController],
    providers: [
        RegistrationFormsService,
        FormResponsesService,
        RegistrationFormRepository,
        FormResponseRepository,
        CoachProfileRepository,
        UserRepository,
    ],
    exports: [
        RegistrationFormsService,
        FormResponsesService,
        RegistrationFormRepository,
        FormResponseRepository,
    ],
})
export class RegistrationFormsModule {}
