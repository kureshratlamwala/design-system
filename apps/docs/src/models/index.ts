import type { DocModel } from '../doc-kit/model';
import { MODELS as ALL } from '../generated/models';

/** Every documented component: one <id>.docs.tsx per component folder, collected by scripts/gen-index.mjs. */
export const MODELS: DocModel[] = ALL;
export const modelById = (id: string) => MODELS.find(m => m.id === id);
