import { Controller, Post, Get, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse, ApiBearerAuth, ApiUnauthorizedResponse, ApiBadRequestResponse, ApiCreatedResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { AuthService } from '../services/auth.service';
import { LoginDto } from '../dto/login.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { CoachesService } from '../../coaches/services/coaches.service';
import { AthletesService } from '../../athletes/services/athletes.service';
import { CreateCoachRequestDto } from '../../coaches/dto/create-coach-request.dto';
import { CreateAthleteRequestDto } from '../../athletes/dto/create-athlete-request.dto';
import { ForgotPasswordDto } from '../dto/forgot-password.dto';
import { ResetPasswordDto } from '../dto/reset-password.dto';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly coachesService: CoachesService,
        private readonly athletesService: AthletesService,
    ) {}

    @Public()
    @Post('login')
    @ApiOperation({ summary: 'Login to the application', description: '[Public] Authenticates any user (Admin, Coach, Captain, Athlete) and returns a JWT access token.' })
    @ApiOkResponse({ description: 'Successfully authenticated, returns JWT token.' })
    @ApiBadRequestResponse({ description: 'Validation failed (e.g., missing email or password)' })
    @ApiUnauthorizedResponse({ description: 'Invalid credentials' })
    async login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }

    @Public()
    @Post('register/coach')
    @ApiOperation({ summary: 'Register as a Coach', description: '[Public] Self-register a new coach account. No authentication required.' })
    @ApiCreatedResponse({ description: 'Coach registered successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed or duplicate email/staff ID' })
    async registerCoach(@Body() dto: CreateCoachRequestDto) {
        return this.coachesService.registerCoach(dto);
    }

    @Public()
    @Post('register/athlete')
    @ApiOperation({ summary: 'Register as an Athlete', description: '[Public] Self-register a new athlete account. No authentication required.' })
    @ApiCreatedResponse({ description: 'Athlete registered successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed or duplicate email/matric number' })
    async registerAthlete(@Body() dto: CreateAthleteRequestDto) {
        return this.athletesService.registerAthlete(dto);
    }

    @Post('logout')
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Logout from the application', description: '[Authenticated] Invalidates the current session.' })
    @ApiOkResponse({ description: 'Successfully logged out' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    async logout(@CurrentUser() user: any) {
        return this.authService.logout(user.id);
    }

    @Post('refresh')
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Refresh JWT token', description: '[Authenticated] Generates a new access token for the current user.' })
    @ApiOkResponse({ description: 'Returns a new access token' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized or token expired' })
    async refresh(@CurrentUser() user: any) {
        return this.authService.refresh(user.id);
    }

    @Get('me')
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get current user profile', description: '[Authenticated] Returns the currently authenticated user details.' })
    @ApiOkResponse({ description: 'Returns the current user details' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiNotFoundResponse({ description: 'User not found' })
    async getMe(@CurrentUser() user: any) {
        return this.authService.getMe(user.id);
    }

    @Public()
    @Post('forgot-password')
    @ApiOperation({ summary: 'Request password reset', description: '[Public] Generates a reset token and sends an email if the user exists.' })
    @ApiOkResponse({ description: 'Reset link generated successfully' })
    async forgotPassword(@Body() dto: ForgotPasswordDto) {
        return this.authService.forgotPassword(dto);
    }

    @Public()
    @Post('reset-password')
    @ApiOperation({ summary: 'Reset password', description: '[Public] Resets the user password using a valid token.' })
    @ApiOkResponse({ description: 'Password reset successfully' })
    @ApiUnauthorizedResponse({ description: 'Invalid or expired token' })
    async resetPassword(@Body() dto: ResetPasswordDto) {
        return this.authService.resetPassword(dto);
    }
}
