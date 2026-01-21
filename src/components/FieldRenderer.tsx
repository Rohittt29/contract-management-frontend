import React from 'react';
import type { Field } from '../models/Field';

interface FieldRendererProps {
    field: Field;
    value: string;
    onChange?: (value: string) => void;
    disabled?: boolean;
}

export const FieldRenderer: React.FC<FieldRendererProps> = ({ field, value, onChange, disabled = false }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        if (onChange) onChange(e.target.value);
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onChange) onChange(e.target.checked.toString());
    };

    if (field.type === 'TEXT') {
        return (
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                <div className="mt-1">
                    <input
                        type="text"
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                        value={value}
                        onChange={handleChange}
                        disabled={disabled}
                        placeholder={`Enter ${field.label}`}
                    />
                </div>
            </div>
        );
    }

    if (field.type === 'DATE') {
        return (
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                <div className="mt-1">
                    <input
                        type="date"
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                        value={value}
                        onChange={handleChange}
                        disabled={disabled}
                    />
                </div>
            </div>
        );
    }

    if (field.type === 'CHECKBOX') {
        return (
            <div className="mb-4 flex items-center">
                <input
                    id={field.id}
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    checked={value === 'true'}
                    onChange={handleCheckboxChange}
                    disabled={disabled}
                />
                <label htmlFor={field.id} className="ml-2 block text-sm text-gray-900">
                    {field.label}
                </label>
            </div>
        );
    }

    if (field.type === 'SIGNATURE') {
        // Simple text input for signature as per "Simple implementation" unless more required.
        // Assignemnt says "TEXT | DATE | CHECKBOX | SIGNATURE". Signature usually implies more, 
        // but without explicit canvas requirement and "Code must be simple", a styled text input indicating 'Signed By' is often acceptable MVP.
        // However, to make it distinct, let's style it differently.
        return (
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">{field.label} (Signature)</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                    <input
                        type="text"
                        className="focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border font-script text-lg"
                        style={{ fontFamily: 'cursive' }}
                        value={value}
                        onChange={handleChange}
                        disabled={disabled}
                        placeholder="Type name to sign"
                    />
                </div>
            </div>
        );
    }

    return null;
};
