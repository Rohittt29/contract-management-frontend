import type { Blueprint } from '../models/Blueprint';

const BLUEPRINTS_KEY = 'eurusys_blueprints';

export const getBlueprints = (): Blueprint[] => {
    const data = localStorage.getItem(BLUEPRINTS_KEY);
    if (!data) return [];
    try {
        return JSON.parse(data);
    } catch (e) {
        console.error("Failed to parse blueprints", e);
        return [];
    }
};

export const saveBlueprints = (blueprints: Blueprint[]) => {
    localStorage.setItem(BLUEPRINTS_KEY, JSON.stringify(blueprints));
};

export const addBlueprint = (blueprint: Blueprint) => {
    const current = getBlueprints();
    const updated = [...current, blueprint];
    saveBlueprints(updated);
};
