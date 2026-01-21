import React from 'react';

export type FilterType = 'ALL' | 'ACTIVE' | 'PENDING' | 'SIGNED';

interface FilterBarProps {
    currentFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ currentFilter, onFilterChange }) => {
    const filters: FilterType[] = ['ALL', 'ACTIVE', 'PENDING', 'SIGNED'];

    return (
        <div className="border-b p-4 flex gap-4 overflow-x-auto bg-gray-50">
            {filters.map(f => (
                <button
                    key={f}
                    onClick={() => onFilterChange(f)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${currentFilter === f
                            ? 'bg-blue-100 text-blue-800'
                            : 'text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    {f.charAt(0) + f.slice(1).toLowerCase()}
                </button>
            ))}
        </div>
    );
};
