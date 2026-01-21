import type { ContractStatus } from '../models/Contract';

export const getAllowedActions = (status: ContractStatus): ContractStatus[] => {
    switch (status) {
        case 'CREATED':
            return ['APPROVED', 'REVOKED'];
        case 'APPROVED':
            return ['SENT']; // Strict interpretation: No REVOKED from APPROVED
        case 'SENT':
            return ['SIGNED', 'REVOKED'];
        case 'SIGNED':
            return ['LOCKED'];
        case 'LOCKED':
        case 'REVOKED':
            return [];
        default:
            return [];
    }
};

export const canEditContract = (status: ContractStatus): boolean => {
    // "Disable editing when LOCKED or REVOKED"
    return status !== 'LOCKED' && status !== 'REVOKED';
};
