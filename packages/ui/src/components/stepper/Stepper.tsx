import React from 'react';
import MuiStepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepButton from '@mui/material/StepButton';
import { cx } from '../../lib/utils';

export interface StepItem {
  id: string;
  label: string;
  /** Supporting text under the label (Figma "text + supporting text"). */
  description?: string;
}
export interface StepperProps {
  steps: StepItem[];
  /** Index of the current step. Earlier steps show as done. */
  current: number;
  /** Lets people go back to a completed step. */
  onStepClick?: (index: number) => void;
  /** horizontal (wizard headers) or vertical (side panels, long setups). */
  orientation?: 'horizontal' | 'vertical';
  /** Connectors grow to fill the row instead of a fixed 3rem line. */
  stretch?: boolean;
}

/** MUI passes the step number as `icon`. */
function StepDot({ icon, active, completed }: { icon?: React.ReactNode; active?: boolean; completed?: boolean }) {
  return <span className={cx('lds-step__dot', active && 'is-current', completed && 'is-done')} aria-hidden>
    {completed ? <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2.5 6.2 2.3 2.3 4.7-5" /></svg> : icon}
  </span>;
}

/** Stepper (MUI Stepper): where people are in a multi-step task. Numbers turn into checks as steps complete. */
export function Stepper({ steps, current, onStepClick, orientation = 'horizontal', stretch }: StepperProps) {
  return (
    <MuiStepper activeStep={current} orientation={orientation} className={cx('lds-stepper', stretch && 'lds-stepper--stretch')} nonLinear={!!onStepClick} aria-label="Progress">
      {steps.map((s, i) => {
        const label = <StepLabel slots={{ stepIcon: StepDot }} optional={s.description ? <span className="lds-step__desc">{s.description}</span> : undefined}>{s.label}<span className="lds-visually-hidden">{i < current ? ' (done)' : i === current ? ' (current step)' : ''}</span></StepLabel>;
        return (
          <Step key={s.id} completed={i < current} aria-current={!onStepClick && i === current ? 'step' : undefined}>
            {/* MUI v9: a Stepper with StepButtons is a tablist, so every step is a button (tab); steps not reached yet are disabled. */}
            {onStepClick ? <StepButton onClick={() => onStepClick(i)} disabled={i > current} icon={<StepDot icon={i + 1} active={i === current} completed={i < current} />} disableRipple>{label}</StepButton> : label}
          </Step>
        );
      })}
    </MuiStepper>
  );
}
