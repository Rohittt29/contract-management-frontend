export type ContractStatus = 'CREATED' | 'APPROVED' | 'SENT' | 'SIGNED' | 'LOCKED' | 'REVOKED';

export interface Contract {
    id: string;
    name: string; // Added based on dashboard requirement
    blueprintId: string;
    blueprintName: string; // Snapshot for easy display
    values: Record<string, string>; // fieldId -> value. For CHECKBOX, 'true'/'false'.
    status: ContractStatus;
    createdAt: string; // ISO date string
}
