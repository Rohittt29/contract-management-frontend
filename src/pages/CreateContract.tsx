import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getBlueprints } from '../state/blueprintStore';
import { addContract } from '../state/contractReducer';
import type { Blueprint } from '../models/Blueprint';
import type { Contract } from '../models/Contract';
import { Button } from '../components/Button';
import { FieldRenderer } from '../components/FieldRenderer';

export const CreateContract: React.FC = () => {
    const navigate = useNavigate();
    const [blueprints, setBlueprints] = useState<Blueprint[]>([]);
    const [selectedBlueprintId, setSelectedBlueprintId] = useState<string>('');
    const [contractName, setContractName] = useState('');
    const [fieldValues, setFieldValues] = useState<Record<string, string>>({});

    useEffect(() => {
        setBlueprints(getBlueprints());
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const selectedBlueprint = blueprints.find(b => b.id === selectedBlueprintId);

    const handleCreate = () => {
        if (!selectedBlueprint || !contractName.trim()) return;

        const newContract: Contract = {
            id: crypto.randomUUID(),
            name: contractName,
            blueprintId: selectedBlueprint.id,
            blueprintName: selectedBlueprint.name,
            values: fieldValues,
            status: 'CREATED',
            createdAt: new Date().toISOString(),
        };

        addContract(newContract);
        navigate('/');
    };

    const handleFieldChange = (fieldId: string, value: string) => {
        setFieldValues(prev => ({ ...prev, [fieldId]: value }));
    };

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Create New Contract</h1>

            <div className="bg-white shadow rounded-lg p-6 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Blueprint</label>
                    <select
                        className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                        value={selectedBlueprintId}
                        onChange={(e) => {
                            setSelectedBlueprintId(e.target.value);
                            setFieldValues({});
                        }}
                    >
                        <option value="">-- Select a Blueprint --</option>
                        {blueprints.map(bp => (
                            <option key={bp.id} value={bp.id}>{bp.name}</option>
                        ))}
                    </select>
                </div>

                {selectedBlueprint && (
                    <div className="animate-fade-in">
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Contract Name</label>
                            <input
                                type="text"
                                className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                                value={contractName}
                                onChange={(e) => setContractName(e.target.value)}
                                placeholder="e.g. John Doe - NDA"
                            />
                        </div>

                        <hr className="my-6" />
                        <h3 className="font-semibold text-gray-900 mb-4">Contract Details</h3>

                        <div className="space-y-4">
                            {selectedBlueprint.fields.map(field => (
                                <FieldRenderer
                                    key={field.id}
                                    field={field}
                                    value={fieldValues[field.id] || ''}
                                    onChange={(val) => handleFieldChange(field.id, val)}
                                    // Fields are editable during creation
                                    disabled={false}
                                />
                            ))}
                        </div>

                        <div className="mt-8 flex justify-end gap-3">
                            <Button variant="secondary" onClick={() => navigate('/')}>
                                Cancel
                            </Button>
                            <Button onClick={handleCreate} disabled={!contractName}>
                                Create Contract
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
