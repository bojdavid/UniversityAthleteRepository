export class UserSessionResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;

    userId: string;
    refreshTokenHash: string;
    deviceName: string | null;
    browser: string | null;
    operatingSystem: string | null;
    userAgent: string | null;
    ipAddress: string | null;
    location: string | null;
    lastActivity: string | null;
    expiresAt: string;
    revokedAt: string | null;
    isCurrent: boolean;
}
