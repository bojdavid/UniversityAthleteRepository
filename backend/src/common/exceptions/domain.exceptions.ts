import { ConflictException, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';

export class AthleteAlreadyExistsException extends ConflictException {
    constructor(identifier: string) {
        super(`Athlete with identifier ${identifier} already exists.`);
    }
}

export class CoachAlreadyAssignedException extends ConflictException {
    constructor(sportId: string) {
        super(`Coach is already assigned to sport ${sportId}.`);
    }
}

export class RegistrationClosedException extends BadRequestException {
    constructor(formId: string) {
        super(`Registration form ${formId} is currently closed.`);
    }
}

export class CompetitionClosedException extends BadRequestException {
    constructor(competitionId: string) {
        super(`Registration for competition ${competitionId} is closed.`);
    }
}

export class MedicalClearanceExpiredException extends ForbiddenException {
    constructor() {
        super('Medical clearance has expired or is invalid.');
    }
}

export class DepartmentNotFoundException extends NotFoundException {
    constructor(departmentId: string) {
        super(`Department with ID ${departmentId} not found.`);
    }
}

export class FacultyNotFoundException extends NotFoundException {
    constructor(facultyId: string) {
        super(`Faculty with ID ${facultyId} not found.`);
    }
}
