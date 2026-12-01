import React, { useState } from 'react';
import MuiAccordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { Icon } from '../icon/Icon';

export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  /** Right side of the header: badge, amount or status. */
  meta?: React.ReactNode;
  /** One small button at the header's right edge ("Add earning"). Rendered beside the header button, not inside it, so both stay separate controls. */
  actions?: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}
export interface AccordionProps {
  items: AccordionItem[];
  /** single: opening one closes the others. */
  type?: 'single' | 'multiple';
  defaultOpen?: string[];
  /** list: rows inside one bordered box. cards: each item is its own card with a 4rem header (issue lists, readiness checks). */
  appearance?: 'list' | 'cards';
  /**
   * tinted (default): white when closed, grey when open, darker grey on hover: sections people work through (earnings, readiness checks).
   * plain: white in every state, a light grey on hover: small or nested accordions, FAQ-style lists inside cards and panels.
   */
  headerAppearance?: 'tinted' | 'plain';
  /** Chevron before (default) or after the title. */
  chevron?: 'start' | 'end';
  /** Docs and tests only: forced state on the first header. */
  forceState?: 'hover' | 'focus';
}

/** Accordion (MUI Accordion): sections people open one or several at a time: earnings breakdowns, readiness checks. */
export function Accordion({ items, type = 'multiple', defaultOpen = [], appearance = 'list', headerAppearance = 'tinted', chevron = 'start', forceState }: AccordionProps) {
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const toggle = (id: string, on: boolean) => setOpen(o => (on ? (type === 'single' ? [id] : [...o, id]) : o.filter(x => x !== id)));
  return (
    <div className="lds-accordion" data-lds-appearance={appearance} data-lds-header={headerAppearance} data-lds-chevron={chevron}>
      {items.map((it, i) => (
        <MuiAccordion key={it.id} expanded={open.includes(it.id)} onChange={(_, on) => toggle(it.id, on)} disabled={it.disabled} slotProps={{ heading: { component: 'h3' } }} className={it.actions ? 'has-actions' : undefined}>
          <AccordionSummary expandIcon={<Icon name="chevron-down" size={20} />} data-lds-state={i === 0 ? forceState : undefined}>
            <span style={{ minWidth: 0, flex: 1 }}>{it.title}</span>{it.meta && <span className="lds-accordion__meta">{it.meta}</span>}
          </AccordionSummary>
          {it.actions && <div className="lds-accordion__actions">{it.actions}</div>}
          <AccordionDetails>{it.content}</AccordionDetails>
        </MuiAccordion>
      ))}
    </div>
  );
}
