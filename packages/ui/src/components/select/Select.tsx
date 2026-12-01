import React, { useEffect, useRef, useState } from 'react';
import { useDefaultSize } from '../../lib/density';
import Autocomplete, { AutocompleteRenderOptionState } from '@mui/material/Autocomplete';
import Popper from '@mui/material/Popper';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import InputBase from '@mui/material/InputBase';
import OutlinedInput from '@mui/material/OutlinedInput';
import { cx, toRem, useControllable, useId } from '../../lib/utils';
import { Icon, IconName } from '../icon/Icon';
import { Avatar } from '../avatar/Avatar';
import { Badge } from '../badge/Badge';
import { Field } from '../field/Field';
import type { StatusTone } from '../status-dot/StatusDot';
import type { FieldSize } from '../text-field/TextField';

export interface SelectOption {
  value: string;
  label: string;
  /** Supporting text after the label ("@olivia", "Hourly"). */
  meta?: string;
  disabled?: boolean;
  /** Options with the same group render under a group heading. */
  group?: string;
  /** Figma "Icon leading". */
  icon?: IconName;
  /** Figma "Avatar leading". */
  avatar?: { name: string; src?: string };
  /** Figma "Dot leading": a status colour. */
  dot?: StatusTone;
}

interface BaseProps {
  options: SelectOption[];
  label?: string;
  placeholder?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  /** md 2.5rem (default) · sm 2.25rem (filter bars) · lg 3rem (prominent modal forms). */
  size?: FieldSize;
  /** Every Lumber dropdown has a search bar. Set false only for lists of five or fewer. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Icon at the start of the trigger. */
  leadingIcon?: IconName;
  'aria-label'?: string;
  className?: string;
  id?: string;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
  /** Load options from the server as people type (large lists: employees, cost codes). Debounced; options becomes the starting list. */
  loadOptions?: (query: string) => Promise<SelectOption[]>;
  /** Offer "Add “…”" when the search matches nothing exactly; onCreate returns the new option. */
  creatable?: { onCreate: (text: string) => SelectOption | Promise<SelectOption>; label?: (text: string) => string };
}
export interface SingleSelectProps extends BaseProps { isMulti?: false; value?: string | null; defaultValue?: string | null; onChange?: (value: string, option: SelectOption) => void; }
export interface MultiSelectProps extends BaseProps {
  isMulti: true; value?: string[]; defaultValue?: string[]; onChange?: (values: string[], options: SelectOption[]) => void;
  /** Chips shown in the trigger before "+N". */
  maxChips?: number;
}
export type SelectProps = SingleSelectProps | MultiSelectProps;

const toneVar = (t: StatusTone) => `var(--lds-color-icon-${t === 'neutral' ? 'subtlest' : t})`;

/** Option row shared by Select, MultiSelect and Combobox (Figma "_Input dropdown menu item"). */
export function OptionRow({ o, selected, multi }: { o: SelectOption; selected: boolean; multi?: boolean }) {
  return <>
    {multi && <span className="lds-cbx" aria-hidden>{selected && <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2.5 6.2 2.3 2.3 4.7-5" /></svg>}</span>}
    {o.icon && <Icon name={o.icon} size={16} />}
    {o.avatar && <Avatar name={o.avatar.name} src={o.avatar.src} size="xs" />}
    {o.dot && <span className="lds-opt__dot" style={{ background: toneVar(o.dot) }} aria-hidden />}
    <span className="lds-opt__body"><span className="lds-opt__label">{o.label}</span>{o.meta && <span className="lds-opt__meta">{o.meta}</span>}</span>
    {!multi && selected && <span className="lds-opt__tick"><Icon name="check" size={20} /></span>}
  </>;
}
const renderOpt = (multi: boolean) => (p: React.HTMLAttributes<HTMLLIElement> & { key?: React.Key }, o: SelectOption, st: AutocompleteRenderOptionState) => {
  const { key, ...li } = p; return <li key={key ?? o.value} {...li} className={cx(li.className, 'lds-opt')}><OptionRow o={o} selected={st.selected} multi={multi} /></li>;
};

/** Renders the Autocomplete listbox in place inside the menu instead of in a second popper. */
function InlinePopper(props: { anchorEl?: unknown; disablePortal?: boolean; open?: boolean; className?: string; children?: React.ReactNode; style?: React.CSSProperties }) {
  // MUI passes the anchor width in px; the menu already fills its container, so it is dropped.
  const { anchorEl: _a, disablePortal: _d, open: _o, style, ...other } = props; const { width: _w, ...rest } = style || {}; return <div {...other} style={rest} />;
}

/**
 * Select: a field-styled button that opens a menu with a search bar and the options (MUI Popper + Autocomplete).
 * Single selection closes the menu; multi selection (isMulti) keeps it open and shows checkboxes, with chips and "+N" in the trigger.
 */
export function Select(props: SelectProps) {
  const { options: baseOptions, label, placeholder = 'Select', helperText, error, required, disabled, size: sizeProp, searchable = true, searchPlaceholder = 'Search', leadingIcon, className, id, forceState, loadOptions, creatable } = props;
  const size = useDefaultSize<FieldSize>(sizeProp, 'md', 'sm');
  const multi = props.isMulti === true;
  const autoId = useId('sel'); const tid = id || autoId; const helpId = `${tid}-msg`;
  const [single, setSingle] = useControllable<string | null>(!multi ? (props as SingleSelectProps).value : undefined, !multi ? ((props as SingleSelectProps).defaultValue ?? null) : null);
  const [many, setMany] = useControllable<string[]>(multi ? (props as MultiSelectProps).value : undefined, multi ? ((props as MultiSelectProps).defaultValue ?? []) : []);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [query, setQuery] = useState('');
  const trig = useRef<HTMLButtonElement>(null);
  const open = !!anchor;
  const dismiss = () => { setAnchor(null); setQuery(''); };
  const close = () => { dismiss(); trig.current?.focus(); };
  // Async and creatable: options seen so far are remembered, so the trigger can always show the chosen label.
  const [loaded, setLoaded] = useState<SelectOption[] | null>(null); const [loadingOpts, setLoadingOpts] = useState(false);
  const seen = useRef(new Map<string, SelectOption>());
  baseOptions.forEach(o => seen.current.set(o.value, o)); loaded?.forEach(o => seen.current.set(o.value, o));
  useEffect(() => {
    if (!loadOptions || !open) return; let live = true; setLoadingOpts(true);
    const t = setTimeout(() => { loadOptions(query).then(r => { if (live) { setLoaded(r); setLoadingOpts(false); } }, () => live && setLoadingOpts(false)); }, 250);
    return () => { live = false; clearTimeout(t); };
  }, [loadOptions, query, open]);
  const CREATE = '__lds_create__';
  const q = query.trim();
  const listed = loadOptions && loaded ? loaded : baseOptions;
  const options = creatable && q && !listed.some(o => o.label.toLowerCase() === q.toLowerCase())
    ? [...listed, { value: CREATE, label: creatable.label ? creatable.label(q) : `Add “${q}”`, icon: 'plus' as IconName }] : listed;
  const pickCreate = async () => { const o = await creatable!.onCreate(q); seen.current.set(o.value, o); return o; };
  const selOne = (single != null ? seen.current.get(single) : null) ?? null;
  const selMany = many.map(v => seen.current.get(v)).filter(Boolean) as SelectOption[];
  const maxChips = multi ? ((props as MultiSelectProps).maxChips ?? 2) : 0;
  const groups = options.some(o => o.group);

  return (
    <Field label={label} htmlFor={tid} required={required} helperText={helperText} error={error} disabled={disabled} className={className} helperId={helpId}>
      <button ref={trig} id={tid} type="button" disabled={disabled} aria-haspopup="listbox" aria-expanded={open} aria-label={!label ? props['aria-label'] : undefined}
        aria-describedby={error || helperText ? helpId : undefined} aria-invalid={!!error || undefined}
        className={cx('lds-fieldbox', open && 'is-open', error && 'is-error')} data-lds-size={size} data-lds-state={forceState}
        onClick={e => (open ? close() : (setQuery(''), setAnchor(e.currentTarget)))}
        onKeyDown={e => { if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); setAnchor(e.currentTarget); } }}>
        {leadingIcon && <span className="lds-fieldbox__icon"><Icon name={leadingIcon} size={20} /></span>}
        {!multi && selOne?.avatar && <Avatar name={selOne.avatar.name} src={selOne.avatar.src} size="xs" />}
        {!multi && selOne?.dot && <span className="lds-opt__dot" style={{ background: toneVar(selOne.dot) }} aria-hidden />}
        {multi && selMany.length > 0
          ? <span className="lds-fieldbox__chips">
              {selMany.slice(0, maxChips).map(o => <Badge key={o.value} size="sm" color="neutral" shape="square">{o.label}</Badge>)}
              {selMany.length > maxChips && <Badge size="sm" color="neutral" shape="square" label={`${selMany.length - maxChips} more selected`}>{`+${selMany.length - maxChips}`}</Badge>}
            </span>
          : <span className={cx('lds-fieldbox__value', !(multi ? selMany.length : selOne) && 'is-placeholder')}>
              {selOne && !multi ? <>{selOne.label}{selOne.meta && <span className="lds-opt__meta"> {selOne.meta}</span>}</> : placeholder}
            </span>}
        <span className="lds-fieldbox__icon lds-fieldbox__chev"><Icon name="chevron-down" size={20} /></span>
      </button>
      <Popper open={open} anchorEl={anchor} placement="bottom-start" className={cx('lds-menu', !searchable && 'is-static')} style={{ minWidth: anchor ? toRem(anchor.offsetWidth) : undefined }}>
        <ClickAwayListener onClickAway={e => { if (!trig.current?.contains(e.target as Node)) dismiss(); }}>
          <div>
            <Autocomplete<SelectOption, boolean, false, false>
              open multiple={multi} disableCloseOnSelect={multi} disablePortal options={options}
              value={multi ? selMany : selOne}
              // The search box filters only; it never shows the selected label (MUI's default for single selection).
              inputValue={query} onInputChange={(e, v, reason) => { if (reason === 'input' || reason === 'clear') setQuery(v); }}
              onChange={(e, v, reason) => {
                if (multi) { const arr = (v as SelectOption[]);
                  if (arr.some(o => o.value === CREATE)) { void pickCreate().then(n => { const next = [...arr.filter(o => o.value !== CREATE), n]; setMany(next.map(o => o.value)); (props as MultiSelectProps).onChange?.(next.map(o => o.value), next); setQuery(''); }); return; }
                  setMany(arr.map(o => o.value)); (props as MultiSelectProps).onChange?.(arr.map(o => o.value), arr); return; }
                if (v && !Array.isArray(v) && v.value === CREATE) { void pickCreate().then(n => { setSingle(n.value); (props as SingleSelectProps).onChange?.(n.value, n); close(); }); return; }
                if (v && !Array.isArray(v)) { setSingle(v.value); (props as SingleSelectProps).onChange?.(v.value, v); }
                if (reason === 'selectOption') close();
              }}
              onClose={(e, reason) => { if (reason === 'escape') close(); else if (reason === 'blur') dismiss(); }}
              groupBy={groups ? o => o.group ?? '' : undefined}
              filterOptions={loadOptions ? (o => o) : creatable ? ((o, st) => o.filter(x => x.value === CREATE || x.label.toLowerCase().includes(st.inputValue.trim().toLowerCase()))) : undefined}
              loading={loadingOpts} loadingText="Loading…"
              getOptionLabel={o => o.label} isOptionEqualToValue={(a, b) => a.value === b.value} getOptionDisabled={o => !!o.disabled}
              noOptionsText="No matches" renderValue={() => null} slots={{ popper: InlinePopper as never }}
              renderOption={renderOpt(multi)}
              renderInput={params => (
                <div className="lds-menu__search" ref={params.slotProps.input.ref}>
                  <Icon name="search" size={16} />
                  <InputBase inputProps={{ ...params.slotProps.htmlInput, 'aria-label': searchable ? searchPlaceholder : (label || props['aria-label'] || 'Options') }} autoFocus placeholder={searchPlaceholder} readOnly={!searchable} />
                </div>
              )}
            />
          </div>
        </ClickAwayListener>
      </Popper>
    </Field>
  );
}

export interface ComboboxProps extends Omit<BaseProps, 'searchable' | 'searchPlaceholder'> {
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null, option: SelectOption | null) => void;
  /** Accept typed values that are not in the list (onChange receives the text). */
  freeSolo?: boolean;
}

/** Combobox (MUI Autocomplete): type in the field to filter, pick from the list. Use when people know what they are looking for. */
export function Combobox({ options, value, defaultValue = null, onChange, label, placeholder = 'Search', helperText, error, required, disabled, size = 'md', leadingIcon, freeSolo, className, id, forceState, ...p }: ComboboxProps) {
  const autoId = useId('cb'); const tid = id || autoId; const helpId = `${tid}-msg`;
  const [v, setV] = useControllable<string | null>(value, defaultValue);
  const sel = options.find(o => o.value === v) ?? null;
  return (
    <Field label={label} htmlFor={tid} required={required} helperText={helperText} error={error} disabled={disabled} className={className} helperId={helpId}>
      <Autocomplete<SelectOption, false, false, boolean>
        id={tid} options={options} value={sel} disabled={disabled} freeSolo={freeSolo}
        onChange={(e, o) => { const val = o == null ? null : typeof o === 'string' ? o : o.value; setV(val); onChange?.(val, typeof o === 'string' ? null : o); }}
        groupBy={options.some(o => o.group) ? o => o.group ?? '' : undefined}
        getOptionLabel={o => (typeof o === 'string' ? o : o.label)} isOptionEqualToValue={(a, b) => a.value === (typeof b === 'string' ? b : b.value)} getOptionDisabled={o => !!o.disabled}
        noOptionsText="No matches" popupIcon={<Icon name="chevron-down" size={20} />} forcePopupIcon clearIcon={<Icon name="x" size={16} />}
        renderOption={renderOpt(false)}
        renderInput={params => (
          <OutlinedInput ref={params.slotProps.input.ref} className={params.slotProps.input.className} id={params.id} disabled={params.disabled} fullWidth error={!!error}
            placeholder={placeholder} data-lds-size={size} data-lds-state={forceState}
            startAdornment={leadingIcon ? <span className="lds-fieldbox__icon"><Icon name={leadingIcon} size={20} /></span> : undefined}
            endAdornment={params.slotProps.input.endAdornment}
            inputProps={{ ...params.slotProps.htmlInput, 'aria-label': !label ? (p['aria-label'] || placeholder) : undefined, 'aria-describedby': error || helperText ? helpId : undefined, 'aria-invalid': !!error || undefined }} />
        )}
      />
    </Field>
  );
}
