/** file-upload: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, UploadDemo } from '../../../../../apps/docs/src/demo/fields';

const fileUpload: DocModel = {
  id: 'file-upload', name: 'File upload', level: 'molecule', component: 'FileUpload', exports: ['FileUpload', 'UploadedFile', 'formatBytes'], api: ['FileUploadProps', 'UploadedFile'],
  description: 'A drop zone that also opens the file picker, then one row per file with progress, a failed state with "Try again", and remove. The app does the uploading and passes progress back.',
  mui: 'Custom (ButtonBase-like zone, LinearProgress)', figma: { page: 'File upload', node: '1157:90306' },
  defaults: { label: 'Documents', hint: 'PDF, PNG or CSV up to 10 MB', demo: 'empty' },
  render: p => <UploadDemo key={String(p.demo)} {...p} />,
  toProps: ({ demo: _d, ...r }) => ({ ...r, files: '{files}', onFiles: '{upload}' }),
  matrices: [{ id: 'states', title: 'Drop zone states', transpose: true, stateNotes: { hover: 'Pointer over, or a file dragged over the zone.', error: 'Field-level error, e.g. a required attachment is missing.' }, rows: { prop: 'demo', label: 'Files', options: [{ value: 'empty', label: 'No files', description: 'Only the drop zone.' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'focus', 'error', 'disabled'] } },
  { id: 'files', title: 'File rows', transpose: false, rows: { prop: 'demo', label: 'File state', options: [
    { value: 'uploading', label: 'Uploading', description: 'Progress bar and percentage.' }, { value: 'done', label: 'Uploaded', description: 'Green check; remove on the right.' },
    { value: 'failed', label: 'Failed', description: 'Red row, reason, and Try again.' }] }, cols: { kind: 'state', states: ['default'] } }],
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, { kind: 'text', prop: 'hint', label: 'Hint' }, sel('demo', 'Files', [{ value: 'empty', label: 'None' }, { value: 'uploading', label: 'Uploading' }, { value: 'done', label: 'Uploaded' }, { value: 'failed', label: 'Failed' }]),
    { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'error', 'disabled'] }, { kind: 'toggle', prop: 'multiple', label: 'Multiple files' }],
  usage: {
    anatomy: [['Drop zone', 'Dashed border; turns blue on hover and drag'], ['Prompt', '"Click to upload or drag and drop" with types and size'], ['File row', 'Type icon, name, size, then progress, check or error'], ['Actions', 'Try again on failure; remove']],
    when: ['Attaching documents: tax forms, receipts, timesheet imports'],
    dos: ['Say the accepted types and size limit in hint', 'Explain failures in the row ("File is larger than 10 MB")', 'Keep failed files listed so people can retry'],
    donts: ["Don't upload silently: show progress", "Don't clear the list on error"],
    accessibility: ['The zone is a real button; Enter or Space opens the picker', 'Progress bars are labelled with the file name', 'Remove buttons are named "Remove <file>"'],
  },
  conflicts: [{ item: 'Prompt', figma: '"Drag & Drop your file … or browse files"', product: '"Click to upload or drag and drop"', kept: 'Product' },
    { item: 'File type badge', figma: 'Coloured PDF/MP4 file badges', product: 'Brand file icon', kept: 'Product (no file badges in the icon set)' }],
};
export default fileUpload;
