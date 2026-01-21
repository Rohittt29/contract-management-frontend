import React from 'react';
import { Link } from 'react-router-dom';
import type { Contract } from '../models/Contract';
import { StatusBadge } from './StatusBadge';

interface ContractTableProps {
    contracts: Contract[];
}

export const ContractTable: React.FC<ContractTableProps> = ({ contracts }) => {
    if (contracts.length === 0) {
        return (
            <div className="p-12 text-center text-gray-500">
                No contracts found matching this filter.
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-gray-50 border-b">
                        <th className="p-4 font-semibold text-gray-700">Contract Name</th>
                        <th className="p-4 font-semibold text-gray-700">Blueprint</th>
                        <th className="p-4 font-semibold text-gray-700">Created At</th>
                        <th className="p-4 font-semibold text-gray-700">Status</th>
                        <th className="p-4 font-semibold text-gray-700 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {contracts.map(contract => (
                        <tr key={contract.id} className="border-b hover:bg-gray-50 transition">
                            <td className="p-4 font-medium text-gray-900">{contract.name}</td>
                            <td className="p-4 text-gray-600">{contract.blueprintName}</td>
                            <td className="p-4 text-gray-500 text-sm">
                                {new Date(contract.createdAt).toLocaleDateString()}
                            </td>
                            <td className="p-4">
                                <StatusBadge status={contract.status} />
                            </td>
                            <td className="p-4 text-right">
                                <Link to={`/contracts/${contract.id}`}>
                                    <span className="text-blue-600 hover:text-blue-800 text-sm font-medium">View Details &rarr;</span>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
