import type { DocModel } from '../doc-kit/model';
import { MODELS as ATOMS } from './atoms';
import { FIELD_MODELS } from './fields';
import { NAV_MODELS } from './navigation';
import { FEEDBACK_MODELS } from './feedback';
import { SHELL_MODELS } from './shell';
import { DATA_MODELS } from './data';
import { SPECIAL_MODELS } from './specialised';
import { CHART_MODELS } from './charts';
import { GAP_MODELS } from './gaps';

/** Every documented component. Pages, fixtures and conformance cells are generated from this list. */
export const MODELS: DocModel[] = [...ATOMS, ...FIELD_MODELS, ...NAV_MODELS, ...FEEDBACK_MODELS, ...SHELL_MODELS, ...DATA_MODELS, ...SPECIAL_MODELS, ...CHART_MODELS, ...GAP_MODELS];
export const modelById = (id: string) => MODELS.find(m => m.id === id);
