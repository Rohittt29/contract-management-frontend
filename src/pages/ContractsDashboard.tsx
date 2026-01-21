import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getContracts } from '../state/contractReducer';
import type { Contract } from '../models/Contract';
import { Button } from '../components/Button';
import { ContractTable } from '../components/ContractTable';
import { FilterBar, type FilterType } from '../components/FilterBar';

export const ContractsDashboard: React.FC = () => {
    const [contracts, setContracts] = useState<Contract[]>([]);
    const [filter, setFilter] = useState<FilterType>('ALL');

    useEffect(() => {
        setContracts(getContracts());
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const filteredContracts = contracts.filter(c => {
        if (filter === 'ALL') return true;
        if (filter === 'ACTIVE') return ['CREATED', 'APPROVED', 'SENT'].includes(c.status);
        if (filter === 'PENDING') return ['APPROVED', 'SENT'].includes(c.status);
        if (filter === 'SIGNED') return ['SIGNED', 'LOCKED'].includes(c.status);
        return true;
    });

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Contracts Dashboard</h1>
                <div className="space-x-4">
                    <Link to="/blueprints">
                        <Button variant="secondary">Manage Blueprints</Button>
                    </Link>
                    <Link to="/create">
                        <Button>Create New Contract</Button>
                    </Link>
                </div>
            </div>

            <div className="bg-white shadow rounded-lg overflow-hidden">
                <FilterBar currentFilter={filter} onFilterChange={setFilter} />
                <ContractTable contracts={filteredContracts} />
            </div>
        </div>
    );
};
