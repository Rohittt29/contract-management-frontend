import React from 'react';
import type { ContractStatus } from '../models/Contract';

interface StatusBadgeProps {
    status: ContractStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
    const styles: Record<ContractStatus, string> = {
        CREATED: "bg-blue-100 text-blue-800",
        APPROVED: "bg-purple-100 text-purple-800",
        SENT: "bg-yellow-100 text-yellow-800",
        SIGNED: "bg-green-100 text-green-800",
        LOCKED: "bg-gray-800 text-gray-100",
        REVOKED: "bg-red-100 text-red-800",
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
            {status}
        </span>
    );
};
