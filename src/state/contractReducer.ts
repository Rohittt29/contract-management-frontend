import type { Contract } from '../models/Contract';

const CONTRACTS_KEY = 'eurusys_contracts';

export const getContracts = (): Contract[] => {
    const data = localStorage.getItem(CONTRACTS_KEY);
    if (!data) return [];
    try {
        return JSON.parse(data);
    } catch (e) {
        console.error("Failed to parse contracts", e);
        return [];
    }
};

export const saveContracts = (contracts: Contract[]) => {
    localStorage.setItem(CONTRACTS_KEY, JSON.stringify(contracts));
};

export const addContract = (contract: Contract) => {
    const current = getContracts();
    const updated = [contract, ...current]; // Newest first
    saveContracts(updated);
};

export const updateContract = (updatedContract: Contract) => {
    const current = getContracts();
    const updated = current.map(c => c.id === updatedContract.id ? updatedContract : c);
    saveContracts(updated);
};

export const getContractById = (id: string): Contract | undefined => {
    const contracts = getContracts();
    return contracts.find(c => c.id === id);
};

// Reducer pattern for managing Contracts in a complex state if needed, 
// though direct helper usage is simpler given the scope.
// However, let's export a hook-ready structure.

export type ContractAction =
    | { type: 'ADD'; payload: Contract }
    | { type: 'UPDATE'; payload: Contract }
    | { type: 'SET_LIST'; payload: Contract[] };

export const contractReducer = (state: Contract[], action: ContractAction): Contract[] => {
    switch (action.type) {
        case 'ADD': {
            const addedState = [action.payload, ...state];
            saveContracts(addedState);
            // Better to handle side effect in the dispatch wrapper.
            return addedState;
        }
        case 'UPDATE': {
            const updatedState = state.map(c => c.id === action.payload.id ? action.payload : c);
            saveContracts(updatedState);
            return updatedState;
        }
        case 'SET_LIST':
            // Just in case we load from somewhere else
            return action.payload;
        default:
            return state;
    }
};
