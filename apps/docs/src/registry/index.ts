import { ComponentDoc } from './types';
/** Hand-written docs for components not yet on doc models (molecules and up, batch 3+). Atoms live in models/atoms.tsx. */
export const REGISTRY: ComponentDoc[] = [];
export const byId = (id: string) => REGISTRY.find(c => c.id === id);
export * from './types';
