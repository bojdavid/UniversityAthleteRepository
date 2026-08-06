import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../entities/base.entity';

export const ROLES_KEY = 'roles';
export type RoleOrCaptain = UserRole | 'captain';
export const Roles = (...roles: RoleOrCaptain[]) => SetMetadata(ROLES_KEY, roles);
