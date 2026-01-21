import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getContractById, updateContract } from '../state/contractReducer';
import { getBlueprints } from '../state/blueprintStore';
import type { Contract, ContractStatus } from '../models/Contract';
import type { Blueprint } from '../models/Blueprint';
import { StatusBadge } from '../components/StatusBadge';
import { Button } from '../components/Button';
import { FieldRenderer } from '../components/FieldRenderer';
import { getAllowedActions, canEditContract } from '../utils/lifecycle';

export const ContractView: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [contract, setContract] = useState<Contract | null>(null);
    const [blueprint, setBlueprint] = useState<Blueprint | null>(null);

    useEffect(() => {
        if (!id) return;
        const foundContract = getContractById(id);
        if (foundContract) {
            setContract(foundContract);
            const allBlueprints = getBlueprints();
            const foundBlueprint = allBlueprints.find(b => b.id === foundContract.blueprintId);
            if (foundBlueprint) {
                setBlueprint(foundBlueprint);
            }
        }
    }, [id]);

    if (!contract || !blueprint) {
        return <div className="p-12 text-center text-gray-500">Loading or Not Found...</div>;
    }

    const handleStatusChange = (newStatus: ContractStatus) => {
        const updated = { ...contract, status: newStatus };
        updateContract(updated);
        setContract(updated);
    };

    const handleValueChange = (fieldId: string, val: string) => {
        if (!canEditContract(contract.status)) return;
        const updated = {
            ...contract,
            values: { ...contract.values, [fieldId]: val }
        };
        updateContract(updated);
        setContract(updated);
    };

    const allowedTransitions = getAllowedActions(contract.status);
    const isEditable = canEditContract(contract.status);

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <div className="mb-6">
                <Button variant="secondary" onClick={() => navigate('/')} className="mb-4 text-sm">
                    &larr; Back to Dashboard
                </Button>
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                            {contract.name}
                        </h1>
                        <p className="text-gray-500 mt-1">
                            Based on blueprint: <span className="font-medium text-gray-700">{contract.blueprintName}</span>
                        </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <StatusBadge status={contract.status} />
                        <span className="text-xs text-gray-400">ID: {contract.id}</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-xl font-semibold mb-6 border-b pb-2">Contract Details</h2>
                        <div className="space-y-4">
                            {blueprint.fields.map(field => (
                                <FieldRenderer
                                    key={field.id}
                                    field={field}
                                    value={contract.values[field.id] || ''}
                                    onChange={(val) => handleValueChange(field.id, val)}
                                    disabled={!isEditable}
                                />
                            ))}
                        </div>
                        {!isEditable && (
                            <p className="mt-4 text-sm text-yellow-600 bg-yellow-50 p-2 rounded">
                                This contract is {contract.status}. Fields cannot be edited.
                            </p>
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-semibold mb-4">Actions</h2>
                        <p className="text-sm text-gray-500 mb-4">
                            Current state: <strong>{contract.status}</strong>.
                        </p>

                        {allowedTransitions.length === 0 ? (
                            <p className="text-gray-400 italic text-sm">No further actions allowed.</p>
                        ) : (
                            <div className="flex flex-col gap-3">
                                {allowedTransitions.map(status => (
                                    <Button
                                        key={status}
                                        onClick={() => handleStatusChange(status)}
                                        variant={status === 'REVOKED' ? 'danger' : 'success'}
                                        className="w-full justify-center"
                                    >
                                        Mark as {status}
                                    </Button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-semibold mb-2">History</h2>
                        <div className="text-sm text-gray-500 space-y-2">
                            <div className="flex justify-between">
                                <span>Created</span>
                                <span>{new Date(contract.createdAt).toLocaleDateString()}</span>
                            </div>
                            {/* If we stored history log, we'd render it here. For now, static created date per model. */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
