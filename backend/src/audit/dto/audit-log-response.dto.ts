export class AuditLogResponseDto {
    id: string;
    createdAt: string;

    performedById: string | null;
    action: string;
    entityName: string;
    entityId: string;
    oldValues: Record<string, any> | null;
    newValues: Record<string, any> | null;
    ipAddress: string | null;
    userAgent: string | null;
    requestMethod: string | null;
    requestUrl: string | null;
}
