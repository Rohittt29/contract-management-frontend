import React, { useState, useEffect } from 'react';
import { getBlueprints, addBlueprint } from '../state/blueprintStore';
import type { Blueprint } from '../models/Blueprint';
import type { Field, FieldType } from '../models/Field';
import { Button } from '../components/Button';

export const Blueprints: React.FC = () => {
    const [blueprints, setBlueprints] = useState<Blueprint[]>([]);
    const [name, setName] = useState('');
    const [fields, setFields] = useState<Field[]>([]);

    useEffect(() => {
        setBlueprints(getBlueprints());
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleAddField = () => {
        const newField: Field = {
            id: Date.now().toString(),
            label: 'New Field',
            type: 'TEXT',
            order: fields.length + 1,
        };
        setFields([...fields, newField]);
    };

    const updateField = (id: string, updates: Partial<Field>) => {
        setFields(fields.map(f => f.id === id ? { ...f, ...updates } : f));
    };

    const removeField = (id: string) => {
        setFields(fields.filter(f => f.id !== id));
    };

    const handleSave = () => {
        if (!name.trim()) {
            alert("Please enter a blueprint name");
            return;
        }
        if (fields.length === 0) {
            alert("Please add at least one field");
            return;
        }

        const newBlueprint: Blueprint = {
            id: crypto.randomUUID(),
            name,
            fields,
            createdAt: new Date().toISOString(),
        };

        addBlueprint(newBlueprint);
        setBlueprints(getBlueprints());

        // Reset form
        setName('');
        setFields([]);
    };

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Manage Blueprints</h1>

            <div className="bg-white shadow rounded-lg p-6 mb-8">
                <h2 className="text-xl font-semibold mb-4">Create New Blueprint</h2>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Blueprint Name</label>
                    <input
                        className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. NDA Agreement"
                    />
                </div>

                <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-gray-700">Fields</label>
                        <Button variant="secondary" onClick={handleAddField} type="button" className="text-sm py-1">
                            + Add Field
                        </Button>
                    </div>

                    {fields.length === 0 && (
                        <p className="text-gray-500 text-sm italic py-4">No fields added yet.</p>
                    )}

                    <div className="space-y-3">
                        {fields.map((field) => (
                            <div key={field.id} className="flex gap-2 items-start bg-gray-50 p-3 rounded border">
                                <div className="flex-1">
                                    <input
                                        className="w-full p-1 text-sm border-gray-300 rounded mb-1"
                                        value={field.label}
                                        onChange={(e) => updateField(field.id, { label: e.target.value })}
                                        placeholder="Field Label"
                                    />
                                </div>
                                <div className="w-32">
                                    <select
                                        className="w-full p-1 text-sm border-gray-300 rounded"
                                        value={field.type}
                                        onChange={(e) => updateField(field.id, { type: e.target.value as FieldType })}
                                    >
                                        <option value="TEXT">Text</option>
                                        <option value="DATE">Date</option>
                                        <option value="CHECKBOX">Checkbox</option>
                                        <option value="SIGNATURE">Signature</option>
                                    </select>
                                </div>
                                <button
                                    onClick={() => removeField(field.id)}
                                    className="text-red-500 hover:text-red-700 px-2 font-bold"
                                    title="Remove Field"
                                >
                                    &times;
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-end">
                    <Button onClick={handleSave} disabled={!name || fields.length === 0}>
                        Save Blueprint
                    </Button>
                </div>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">Existing Blueprints</h2>
                {blueprints.length === 0 ? (
                    <p className="text-gray-500">No blueprints found.</p>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {blueprints.map(bp => (
                            <div key={bp.id} className="border p-4 rounded hover:bg-slate-50 transition">
                                <h3 className="font-bold text-lg">{bp.name}</h3>
                                <p className="text-sm text-gray-500">{bp.fields.length} Fields</p>
                                <div className="mt-2 text-xs text-gray-400">
                                    Created: {new Date(bp.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
