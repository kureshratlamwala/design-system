import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '../icon/Icon';
import { Spinner } from '../spinner/Spinner';
import { FeaturedIcon, FeaturedTone } from '../featured-icon/FeaturedIcon';
import { MESSAGE_ICON } from '../section-message/SectionMessage';

export type ToastAppearance = 'success' | 'error' | 'information' | 'warning' | 'loading';
export interface ToastOptions {
  appearance?: ToastAppearance;
  /** One line, past tense for a completed action ("Pay group assigned"). */
  title: string;
  description?: string;
  /** Up to two actions ("Undo", "View"). */
  actions?: Array<{ label: string; onClick: () => void }>;
  /** ms before it closes. Default 5s, errors 8s; loading toasts stay until replaced. */
  duration?: number;
  /** Reuse an id to replace a toast in place (loading → success). */
  id?: string;
}
const TONE: Record<ToastAppearance, FeaturedTone> = { success: 'success', error: 'danger', information: 'information', warning: 'warning', loading: 'information' };

export interface ToastProps extends ToastOptions { onClose?: () => void }
/** One toast (Figma "Notifications"). Shown by useToast(); exported for docs and tests. */
export function Toast({ appearance = 'success', title, description, actions, onClose }: ToastProps) {
  return (
    <div className="lds-toast" data-lds-appearance={appearance} role={appearance === 'error' ? 'alert' : 'status'}>
      {appearance === 'loading' ? <span style={{ display: 'inline-flex', marginTop: 'var(--lds-space-025)' }}><Spinner size={20} label="Working" /></span> : <FeaturedIcon icon={appearance === 'error' ? MESSAGE_ICON.error : appearance === 'warning' ? MESSAGE_ICON.warning : appearance === 'information' ? MESSAGE_ICON.information : MESSAGE_ICON.success} tone={TONE[appearance]} />}
      <div className="lds-toast__body">
        <div className="lds-toast__title">{title}</div>
        {description && <div className="lds-toast__desc">{description}</div>}
        {actions?.length ? <div className="lds-toast__actions">{actions.map(a => <button key={a.label} type="button" className="lds-toast__action" onClick={a.onClick}>{a.label}</button>)}</div> : null}
      </div>
      {onClose && appearance !== 'loading' && <button type="button" className="lds-toast__close" aria-label="Close" onClick={onClose}><Icon name="x" size={16} /></button>}
    </div>
  );
}

interface Ctx { show: (o: ToastOptions) => string; dismiss: (id: string) => void }
const ToastCtx = createContext<Ctx>({ show: () => '', dismiss: () => {} });

/** Holds the toast stack (top right, under the top bar). LumberProvider from @lumberfi/ui includes it. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<Array<ToastOptions & { id: string }>>([]); const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const dismiss = useCallback((id: string) => { clearTimeout(timers.current[id]); setList(l => l.filter(t => t.id !== id)); }, []);
  const show = useCallback((o: ToastOptions) => {
    const id = o.id ?? Math.random().toString(36).slice(2);
    setList(l => [...l.filter(t => t.id !== id), { ...o, id }].slice(-4));
    clearTimeout(timers.current[id]);
    if (o.appearance !== 'loading') timers.current[id] = setTimeout(() => dismiss(id), o.duration ?? (o.appearance === 'error' ? 8000 : 5000));
    return id;
  }, [dismiss]);
  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), []);
  return (
    <ToastCtx.Provider value={{ show, dismiss }}>
      {children}
      {typeof document !== 'undefined' && createPortal(<div className="lds-toasts" aria-live="polite">{list.map(t => <Toast key={t.id} {...t} onClose={() => dismiss(t.id)} />)}</div>, document.body)}
    </ToastCtx.Provider>
  );
}
/** const toast = useToast(); toast.show({ title: 'Pay group assigned' }) */
export function useToast() { return useContext(ToastCtx); }
