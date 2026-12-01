import React from 'react';
import { Stepper } from '../stepper/Stepper';
import { Button } from '../button/Button';

export interface WizardStep { id: string; label: string; description?: string }
export interface StepDotsProps { count: number; current: number }

/** Step dots: compact progress for wizard footers ("step 2 of 6"). */
export function StepDots({ count, current }: StepDotsProps) {
  return (
    <div className="lds-stepdots" role="img" aria-label={`Step ${current + 1} of ${count}`}>
      {Array.from({ length: count }, (_, i) => <span key={i} className={i === current ? 'is-current' : i < current ? 'is-done' : undefined} />)}
    </div>
  );
}

export interface WizardProps {
  steps: WizardStep[];
  current: number;
  onStepChange: (index: number) => void;
  /** page: under a page header (full-page setup). panel: inside a SidePanel or Modal. */
  layout?: 'page' | 'panel';
  /** Shown as "Cancel" on the first step. */
  onCancel?: () => void;
  /** Last step's primary action. */
  onFinish?: () => void;
  finishLabel?: string;
  /** Blocks Next until the step is valid. */
  nextDisabled?: boolean;
  /** The current step's content. */
  children?: React.ReactNode;
}

/** Wizard (MUI Stepper + Buttons): a multi-step task. Stepper on top, step content, then Prev / dots / Next. Completed steps stay clickable. */
export function Wizard({ steps, current, onStepChange, layout = 'page', onCancel, onFinish, finishLabel = 'Save', nextDisabled, children }: WizardProps) {
  const last = current === steps.length - 1;
  return (
    <section className="lds-wizard" data-lds-layout={layout} aria-label={steps[current]?.label}>
      <div className="lds-wizard__steps"><Stepper steps={steps} current={current} onStepClick={onStepChange} stretch /></div>
      <div className="lds-wizard__body">{children}</div>
      <div className="lds-wizard__foot">
        <div>{current === 0
          ? onCancel && <Button hierarchy="secondary-gray" onClick={onCancel}>Cancel</Button>
          : <Button hierarchy="secondary-gray" leadingIcon="arrow-left" onClick={() => onStepChange(current - 1)}>Prev: {steps[current - 1].label}</Button>}</div>
        <StepDots count={steps.length} current={current} />
        <div className="lds-wizard__next">{last
          ? <Button onClick={onFinish} disabled={nextDisabled}>{finishLabel}</Button>
          : <Button trailingIcon="arrow-right" onClick={() => onStepChange(current + 1)} disabled={nextDisabled}>Next: {steps[current + 1].label}</Button>}</div>
      </div>
    </section>
  );
}
