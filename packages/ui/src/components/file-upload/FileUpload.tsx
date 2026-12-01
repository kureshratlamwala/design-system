import React, { useRef, useState } from 'react';
import { cx, useId } from '../../lib/utils';
import { Icon, IconName } from '../icon/Icon';
import { IconButton, Button } from '../button/Button';
import LinearProgress from '@mui/material/LinearProgress';
import { Field } from '../field/Field';

export interface UploadedFile {
  id: string;
  name: string;
  /** Bytes. */
  size: number;
  /** 0–100 while uploading; omit (or 100) when done. */
  progress?: number;
  /** Upload failed: says why ("Upload failed, please try again"). */
  error?: string;
}

export interface FileUploadProps {
  label?: string;
  /** Accepted types for the picker ("application/pdf,.csv"). */
  accept?: string;
  /** Types and size limit shown under the prompt ("PDF, PNG or CSV up to 10 MB"). */
  hint?: string;
  multiple?: boolean;
  files?: UploadedFile[];
  /** Files chosen or dropped. The app uploads them and passes progress back through files. */
  onFiles?: (files: File[]) => void;
  onRemove?: (id: string) => void;
  /** Shows "Try again" on failed files. */
  onRetry?: (id: string) => void;
  disabled?: boolean;
  required?: boolean;
  helperText?: string;
  /** Field-level error ("Attach the signed form"). */
  error?: string;
  className?: string;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}

export const formatBytes = (n: number) => (n < 1024 ? `${n} B` : n < 1024 ** 2 ? `${Math.round(n / 1024)} KB` : `${(n / 1024 ** 2).toFixed(1)} MB`);
const typeIcon = (name: string): IconName => (/\.(png|jpe?g|gif|svg|webp)$/i.test(name) ? 'image-01' : /\.(csv|xlsx?)$/i.test(name) ? 'file-04' : 'file-06') as IconName;

/**
 * File upload (custom; Figma "File upload"): a drop zone that also opens the file picker, and one row per file with progress,
 * a failed state with "Try again", and remove. The component never uploads: it reports files and shows the state the app passes back.
 */
export function FileUpload({ label, accept, hint = 'PDF, PNG or CSV up to 10 MB', multiple, files = [], onFiles, onRemove, onRetry, disabled, required, helperText, error, className, forceState }: FileUploadProps) {
  const input = useRef<HTMLInputElement>(null); const [drag, setDrag] = useState(false);
  const id = useId('up'); const helpId = `${id}-msg`;
  const take = (list: FileList | null) => { if (list && list.length && !disabled) onFiles?.(Array.from(multiple ? list : [list[0]])); };
  return (
    <Field label={label} htmlFor={id} required={required} helperText={helperText} error={error} disabled={disabled} className={className} helperId={helpId}>
      <div className="lds-upload">
        <button id={id} type="button" disabled={disabled} aria-describedby={error || helperText ? helpId : undefined}
          className={cx('lds-upload__zone', drag && 'is-drag', disabled && 'is-disabled', error && 'is-error')} data-lds-state={forceState}
          onClick={() => input.current?.click()}
          onDragOver={e => { e.preventDefault(); if (!disabled) setDrag(true); }} onDragLeave={() => setDrag(false)}
          onDrop={e => { e.preventDefault(); setDrag(false); take(e.dataTransfer.files); }}>
          <span className="lds-upload__icon" aria-hidden><Icon name="upload-cloud" size={20} /></span>
          <span className="lds-upload__title"><span className="lds-upload__link">Click to upload</span> or drag and drop</span>
          <span className="lds-upload__hint">{hint}</span>
        </button>
        <input ref={input} type="file" hidden accept={accept} multiple={multiple} onChange={e => { take(e.target.files); e.target.value = ''; }} tabIndex={-1} aria-hidden />
        {files.length > 0 && (
          <ul className="lds-upload__list" aria-label="Files">
            {files.map(f => {
              const uploading = f.progress != null && f.progress < 100 && !f.error;
              return (
                <li key={f.id} className={cx('lds-file', f.error && 'is-error')}>
                  <span className="lds-file__type" aria-hidden><Icon name={typeIcon(f.name)} size={24} /></span>
                  <div className="lds-file__body">
                    <span className="lds-file__name" title={f.name}>{f.name}</span>
                    <span className="lds-file__meta">{f.error ? f.error : `${formatBytes(f.size)}${uploading ? ' · Uploading' : ''}`}</span>
                    {f.error && onRetry && <span><Button hierarchy="link-color" destructive size="xs" onClick={() => onRetry(f.id)}>Try again</Button></span>}
                    {uploading && <div className="lds-file__progress"><LinearProgress variant="determinate" value={f.progress} aria-label={`Uploading ${f.name}`} /><span className="lds-file__pct">{Math.round(f.progress!)}%</span></div>}
                  </div>
                  {!uploading && !f.error && <span className="lds-file__done"><Icon name="check-circle" size={20} label="Uploaded" /></span>}
                  {onRemove && <IconButton icon="trash" label={`Remove ${f.name}`} size="xs" hierarchy="tertiary-gray" onClick={() => onRemove(f.id)} />}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Field>
  );
}
