/**
 * @lumberfi/ui v2: the Lumber design system on MUI.
 * Mount <LumberProvider> once at the app root (from @lumberfi/theme), then build screens only from these exports.
 * Layers: tokens → theme → primitives → atoms → molecules → organisms → templates → patterns.
 */
export * from './lib/utils';
export * from './lib/format';
/* Primitives */
export * from './primitives';
/* Atoms */
export * from './components/icon/Icon';
export * from './components/button/Button';
export * from './components/checkbox/Checkbox';
export * from './components/radio/RadioGroup';
export * from './components/toggle/Toggle';
export * from './components/badge/Badge';
export * from './components/avatar/Avatar';
export * from './components/link/Link';
export * from './components/spinner/Spinner';
export * from './components/skeleton/Skeleton';
export * from './components/progress/ProgressBar';
export * from './components/tooltip/Tooltip';
export * from './components/status-dot/StatusDot';
export * from './components/divider/Divider';
export * from './components/featured-icon/FeaturedIcon';
/* Molecules: fields */
export * from './components/field/Field';
export * from './components/text-field/TextField';
export * from './components/select/Select';
export * from './components/date-picker/DatePicker';
export * from './components/time-picker/TimePicker';
export * from './components/file-upload/FileUpload';
/* Molecules: selection and navigation */
export * from './components/filter-chip/FilterChip';
export * from './components/tag/Tag';
export * from './components/dropdown-menu/DropdownMenu';
export * from './components/split-button/SplitButton';
export * from './components/tabs/Tabs';
export * from './components/segmented-control/SegmentedControl';
export * from './components/breadcrumbs/Breadcrumbs';
export * from './components/pagination/Pagination';
export * from './components/stepper/Stepper';
/* Molecules: feedback and display */
export * from './components/section-message/SectionMessage';
export * from './components/banner/Banner';
export * from './components/inline-message/InlineMessage';
export * from './components/toast/Toast';
export * from './components/empty-state/EmptyState';
export * from './components/metric-card/MetricCard';
export * from './components/detail-list/DetailList';
export * from './components/avatar-item/AvatarItem';
export * from './components/record-pager/RecordPager';
export * from './components/change-summary/ChangeSummary';
export * from './components/status-menu-button/StatusMenuButton';
/* Organisms: shell and navigation */
export * from './components/top-navigation/TopNavigation';
export * from './components/side-navigation/SideNavigation';
export * from './components/sub-navigation/SubNavigation';
export * from './components/page-header/PageHeader';
export * from './components/filter-bar/FilterBar';
export * from './components/table-toolbar/TableToolbar';
/* Organisms: data and overlays */
export * from './components/data-table/DataTable';
export * from './components/data-table/DataTableTools';
export * from './components/modal/Modal';
export * from './components/side-panel/SidePanel';
export * from './components/filters-panel/FiltersPanel';
export * from './components/overlay/Overlay';
export * from './components/accordion/Accordion';
export * from './components/card/Card';
export * from './components/form-section/FormSection';
export * from './components/checkbox-tile/CheckboxTile';
/* Molecules and organisms: specialised (batch 4c) */
export * from './components/period-navigator/PeriodNavigator';
export * from './components/segmented-progress/SegmentedProgressBar';
export * from './components/timeline/Timeline';
export * from './components/calendar/MonthCalendar';
export * from './components/wizard/Wizard';
export * from './components/notification-center/NotificationCenter';
export * from './components/employee-picker/EmployeePicker';
export * from './components/check-preview/CheckPreview';
/* Phase C: gap components */
export * from './components/number-field/NumberField';
export * from './components/date-picker/DateTimePickers';
export * from './components/chip-toggle/ChipToggleGroup';
export * from './components/slider/Slider';
export * from './components/list/List';
export * from './components/simple-table/SimpleTable';
export * from './components/popover/Popover';
export * from './components/tree-view/TreeView';
/* Charts (MUI X Charts Premium) */
export * from './components/charts/Charts';
/* Theme and provider are re-exported so apps import everything from one place.
 * LumberProvider here = the theme provider + ToastProvider (the toast stack lives in this package). */
export { createLumberTheme, lumberTheme } from '../../theme/src';
export { LumberProvider } from './provider';
export { DensityProvider, useDensity, type Density } from './lib/density';
export type { LumberProviderProps } from '../../theme/src';
