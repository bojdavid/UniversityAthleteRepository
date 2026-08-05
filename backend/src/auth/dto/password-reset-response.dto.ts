export class PasswordResetResponseDto {
    id: string;
    createdAt: string;

    userId: string;
    hashedToken: string;
    expiresAt: string;
    usedAt: string | null;
}
