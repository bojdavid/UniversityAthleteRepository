import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class ResetPasswordDto {
    @ApiProperty({ description: 'The password reset token', example: 'abc123xyz' })
    @IsString()
    @IsNotEmpty()
    token: string;

    @ApiProperty({ description: 'The new password', example: 'newpassword123' })
    @IsString()
    @IsNotEmpty()
    @MinLength(5, { message: 'Password must be at least 5 characters long' })
    newPassword: string;
}
