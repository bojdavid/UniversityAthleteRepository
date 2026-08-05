export class EmailVerificationResponseDto {
    id: string;
    createdAt: string;

    userId: string;
    token: string;
    expiresAt: string;
    verifiedAt: string | null;
}
