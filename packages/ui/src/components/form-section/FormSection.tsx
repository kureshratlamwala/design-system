import React from 'react';

export interface FormSectionProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Fields (TextField, Select, RadioGroup…). */
  children: React.ReactNode;
  /** side: title column beside the fields (settings pages, default). stacked: title above (modals, panels). */
  layout?: 'side' | 'stacked';
  /** Fields in one column (default) or two. */
  columns?: 1 | 2;
  /** Section-level actions under the fields (Save, Cancel). */
  actions?: React.ReactNode;
}

/** Form section (product settings layout): a titled group of fields, up to 51.75rem wide. Sections stack with a divider. */
export function FormSection({ title, description, children, layout = 'side', columns = 1, actions }: FormSectionProps) {
  return (
    <section className="lds-form-section" data-lds-layout={layout}>
      <div><h3 className="lds-form-section__title">{title}</h3>{description && <p className="lds-form-section__desc">{description}</p>}</div>
      <div className="lds-form-section__fields" data-lds-columns={columns}>{children}</div>
      {actions && <div className="lds-form-section__actions">{actions}</div>}
    </section>
  );
}
