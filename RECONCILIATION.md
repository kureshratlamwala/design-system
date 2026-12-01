# LDS v1.2: reconciliation with the product prototypes

**Target:** desktop 1920×1080, light mode only. **Neutral palette:** slate (current LDS), confirmed by the design lead.

**Sources:** 13 product prototypes in four groups.
- **Payroll:** Payroll Run (TIM-32652), Push to payroll and its hybrid view.
- **Reports:** General Ledger (A and B) and Tax Center.
- **People and settings:** Users / Assign pay group, Vacation Pay, Time off (unified) and Holiday calendar.
- **Other flows:** Union Agent, Recurring Earnings, Employee selection and filter chips, and Bank Accounts.

The full extracted specs are in `refs/spec-*.md`.

**Rule:** where prototypes disagree, the most common value wins. Where a prototype uses the Untitled grey ramp, its value is mapped to the nearest slate step:

| Untitled grey | Slate |
|---|---|
| #f9fafb | #f8fafc |
| #f2f4f7 | #eef2f6 |
| #eaecf0 | #e3e8ef |
| #d0d5dd | #cdd5df |
| #667085 | #697586 |
| #475467 | #4b5565 |
| #344054 | #364152 |
| #101828 | #111927 |

Outliers are listed at the bottom and were not adopted.

## Decisions

| Area | v1.1 | v1.2 | Evidence (majority) |
|---|---|---|---|
| Top bar height | 4.5rem | **4.5rem (unchanged)** | Payroll Run, all 4 settings, Recurring Earnings, Bank Accounts. The 3.5rem (reports) and 4rem (Push to payroll) bars are outliers |
| Top bar hover/active | white 12% | **white 10%** | Payroll Run, settings, Recurring Earnings, Bank Accounts, reports |
| Top bar shadow | none | **shadow.md** | Payroll Run, Vacation Pay, Time off, Recurring Earnings, Bank Accounts, payroll V3 |
| Logo → nav gap | 2.5rem | **3rem** | all |
| Shadows | raised, overlay | **+ xs, sm, md, lg**. Modals, panels and tooltips use lg | xs on every button and input (Payroll Run, Vacation Pay, Recurring Earnings, Bank Accounts, V3). lg on modals (Payroll Run, GL, Vacation Pay, Recurring Earnings, Bank Accounts) |
| Field focus | 0.25rem blue at 20% | **brand border + solid 0.25rem #f5f8ff ring** | Payroll Run, Vacation Pay, Holiday, Union Agent, Recurring Earnings, Bank Accounts, GL |
| Keyboard focus on buttons and controls | blue 20% ring | **0.125rem #2970ff outline, 0.125rem offset** | GL `:focus-visible`. The pale field ring is too faint to be the only keyboard indicator (WCAG 2.4.7) |
| Card radius | 1rem | **0.75rem** | Payroll Run, Push to payroll, GL, Recurring Earnings, Bank Accounts, Holiday |
| New radius step | — | **0.375rem (radius.small-medium)**: nav items, segments, menu items | all |
| Danger button | #b42318 / hover #912018 | **#d92d20 / hover #b42318** | Payroll Run, V3, Bank Accounts, Union Agent |
| Button md | 2.75rem, 0.625rem 1.25rem | **2.5rem, 0.625rem 1rem** | Payroll Run, Push to payroll, Vacation Pay, Time off, Recurring Earnings, Bank Accounts |
| Button sizes | sm 36 / md 44 / lg 48 | **xs 32 / sm 36 / md 40 / lg 44** | Holiday, Union Agent, GL, Time off |
| Button + input shadow | none | **shadow.xs** | as above |
| Field height | md 48 / sm 40 | **sm 36 / md 40 / lg 48** | settings, Recurring Earnings, Bank Accounts at 40. 48 stays for prominent modal forms |
| Field padding | 0 0.875rem | **0 0.75rem** | all |
| Error field border | #fecdca | **#fda29b** | Vacation Pay, Recurring Earnings |
| Checkbox | 1.125rem | **1rem** | Payroll Run, Push to payroll, Vacation Pay, Holiday, Recurring Earnings, Employee selection, Tax Center, V3 |
| Radio | 1.125rem, 0.5rem dot | **1rem, 0.375rem dot** | Vacation Pay, Time off, Recurring Earnings, GL |
| Toggle md | 40×22 | **36×20** | Vacation Pay, Holiday, Recurring Earnings, Employee selection |
| Table cell padding | 1rem | **0.75rem** | Payroll Run, settings, Push to payroll, V3 |
| Table header text | #364152 | **#4b5565** | Users, Holiday, Payroll Run, Union Agent, V3 |
| Page tabs | 0.875rem, gap 24, 0.125rem underline | **gap 8, padding 0.75rem; `size="large"`: 1rem with a #f5f8ff fill and a 0.1875rem underline** | Users, Time off, Bank Accounts, Payroll Run, Holiday |
| Tab count | 1.25rem pill | **1rem tall, radius 0.1875rem, solid brand when active** | Holiday, Time off, Payroll Run, V3 |
| Pagination active | brand-tinted | **neutral #eef2f6, text #111927 / 600** | Push to payroll, Payroll Run, Users |
| Modal header | no divider, 1.5rem title | **divider, 1.125rem / 600 title, 1rem 1.5rem padding, min-height 4rem** | Payroll Run (16), GL, Vacation Pay, Recurring Earnings (18), Users (16) |
| Modal sizes | 440 / 600 / 800 | **sm 480 / md 600 / lg 800 / xl 960** | Vacation Pay, GL, Employee selection |
| Side panel | 480 / 640 / 880, rounded, 1.25rem title | **480 / 720 / 880 / full (100% − 16rem), square, divided header, 1.5rem title, optional grey body** | Push to payroll, Payroll Run, Vacation Pay, Recurring Earnings, Tax Center, Holiday, GL |
| Toast | white-ish, overlay shadow, untinted description | **top-right, 33.5rem, radius 12, padding 16, gap 16, shadow.xs, whole toast tinted, featured ring icon**. Success #f6fef9 / #75e0a7, error #fffbfa / #fda29b, info #f5f8ff / #84adff | Payroll Run, Push to payroll, GL, Tax Center, Users |
| Section message | padding 12 / 16, radius 8 | **padding 16, radius 12, gap 16, shadow.xs, featured ring icon** (Figma V2 alert) | Push to payroll `.alertv2`, Payroll Run `.alert` |
| Tooltip | radius 4, 0.375rem 0.625rem, max 280 | **radius 8, 0.5rem 0.75rem, max 340, shadow.lg** | Payroll Run, GL, Recurring Earnings, Bank Accounts, Push to payroll, Employee selection |
| Lozenge md | 0.1875rem 0.75rem | **0.25rem 0.75rem** | Payroll Run, Users, Holiday, GL |
| Settings layout | side nav 17.5rem, fields 40rem, section dividers | **side nav 15rem, fields up to 51.75rem, no dividers, white page, 1.875rem title** | Vacation Pay, Time off, Holiday, Recurring Earnings |
| Page title (top-level and settings) | 1.5rem only | **+ `size="large"` 1.875rem / 2.375rem** | Vacation Pay, Holiday, Recurring Earnings |
| Empty state | plain grey text | **dashed 0.0938rem box, radius 12, icon tile, 1rem / 600 title, CTA** | Holiday, Push to payroll, Bank Accounts, Recurring Earnings, Union Agent |
| Accordion | rows in one box, 90° chevron | **chevron-down rotating 180°**. New `appearance="cards"`: separate 0.75rem cards with a 4rem header | GL, Payroll Run, Holiday, Users |
| Stepper | 3rem connector, ring 20% | **ring 10%, check icon when done, `stretch` connector option** | Holiday, Recurring Earnings, Union Agent |
| Avatar | grey with a border | **brand-tinted #eff4ff / #0040c1, no border** | Push to payroll, Employee selection |
| Skeleton | radius 4 | **radius 6** | Payroll Run, GL |
| Danger menu item | #b42318 | **#d92d20** | Vacation Pay, Recurring Earnings |

## New components

- **SplitButton:** primary or secondary action with a menu arrow (Payroll Run, Push to payroll, Employee selection).
- **FilterChip / FilterChipGroup:** "Label: value" chips with a count and a clear button; inactive chips are blue text only (Employee selection, Push to payroll, Tax Center).
- **Timeline:** rail with tone dots and a ringed current dot (Push to payroll history).
- **Card `headerAppearance="tinted"`:** grey header band with a divider (Push to payroll `.block`, Payroll Run `.gblock`).
- **SegmentedControl `appearance="bordered"`:** joined bordered group, active #f5f8ff with brand text (Union Agent, Recurring Earnings, Time off, Holiday).

## Not adopted (outliers or decisions to revisit)

- **Untitled grey ramp:** slate was chosen. Prototypes using the Untitled ramp should migrate.
- **Tax Center styling:** blue #1a5ff0, 0.375rem buttons at weight 500, no Inter font. This is the least aligned prototype.
- **3.5rem report top bar** with a solid #2b2b2b active item. Revisit if Reports is meant to differ.
- **Toast placement variants:** bottom-centre snackbar (Union Agent, Holiday) and dark bottom-right (Bank Accounts). Top-right tinted is the majority.
- **Grey "information" alert** (Users, Vacation Pay, Recurring Earnings). It's available as `appearance="neutral"`; information stays blue.
- **Dark segmented control** (#101828 / black active item, Payroll Run and Bank Accounts) and **0.9375rem / 0.8125rem type steps.** Candidates for v1.3.
- **Employee picker modal and wizard footer** (Employee selection, Recurring Earnings). Patterns for v1.3, built from these components.

---

## v2: Figma-derived changes (checkpoint 1, round 2)

Source: LDS Figma file `eMHfQZpkeX2tLb4UL0RuBG`. Figma decides structure, axes and naming. Values come from the product prototypes wherever the product has moved past Figma, unless a decision below says otherwise. Each atom's docs page lists its own Figma vs product table.

### Taken from Figma
| Area | Change |
|---|---|
| Button API | `appearance` replaced by Figma's `hierarchy`: primary, secondary-gray, secondary-color, tertiary-gray, tertiary-color, link-color, link-gray, plus a `destructive` flag that applies to every hierarchy. |
| Button sizes | xs 32 / sm 36 / md 40 / lg 44 / xl 48. Horizontal padding 0.75/0.875/1/1.125/1.25rem. lg and xl use 1rem text. Icons are 1rem at xs and sm, 1.25rem from md up. |
| Button content | Leading icon, trailing icon, both, dot leading, icon only (IconButton). |
| Badge | Lozenge and the count Badge merged into one `Badge` (MUI Chip). Variants subtle, outline (0.0938rem), bold and modern. Shapes pill and square (0.375rem radius). Sizes sm 22 / md 24 / lg 1.75rem. Content: dot, leading or trailing icon, avatar, close, icon only, counts. `Lozenge` and `StatusLozenge` are removed; `StatusBadge` replaces `StatusLozenge`. |
| Decorative colours | New palette ramps blue-light, indigo, pink, orange and gray-blue (50/200/500/600/700), for category badges only. |
| Checkbox / Radio | sm 1rem (default) and md 1.25rem. |
| Toggle | sm 36×20 (default) and md 44×24. |
| Avatar | xs 24 / sm 32 / md 40 / lg 48 / xl 56 / 2xl 64, placeholder icon, and online/away/busy status dot. |
| Tooltip | Optional supporting text and arrow. |

### Product kept over Figma (pending your call)
| Item | Figma | Product (used) |
|---|---|---|
| Primary button hover | #84adff (lighter) | #0040c1 (darker, every payroll prototype) |
| Focus | Grey 0.25rem ring #e0e0e0 | 0.125rem #2970ff outline (WCAG focus visibility) |
| Tertiary and link colour text | Grey #555 | Lumber blue |
| Text button height | 2.0625/2.3125/2.4375/2.6875rem (normal line height) | 2.25/2.5/2.75/3rem, matching the icon-only sizes |
| Neutral greys | Untitled grey | Slate (decided) |

### Decided at this checkpoint
- Badge heights follow Figma (1.375/1.5/1.75rem), replacing the tighter lozenge (about 1.1875/1.3125rem).
- Bold badges (not in Figma) use the 600 fill. Where white text on 600 is below 4.5:1 (success, warning, blue light, pink, orange), the fill steps to 700.

### Fixes found by the new forced-vs-real state test
- The docs site had a global `:focus-visible` ring that leaked into components. It's now removed; components own their focus styles.
- Button `xs` rendered at 2.25rem because MUI's small size class won. `data-lds-size` now takes precedence.
- Primary IconButton turned its icon grey on real hover. The generic hover colour now applies only to raw MUI IconButtons.
- Toggle forced hover and focus didn't style the track, because MUI forwards extra props to the switch base. The rules now target the sibling track.

## v2: Batch 3a, form-field molecules

Field, TextField (+ TextArea, SearchField), Select (single, multi) and Combobox, DatePicker, DateRangePicker, TimePicker, FileUpload.

### Taken from Figma
- **Input types** become props: icon leading (`leadingIcon`), leading text (`prefix`), trailing text (`suffix`), and the tags/multi type (`Select isMulti`).
- **Dropdown option types:** default, icon leading, avatar leading, dot leading and checkbox leading (multi), each with supporting text (`meta`) and a check on the selected option.
- **Range picker:** two months side by side, plus the preset list (Today … Last year), shown with `presets`.
- **File upload rows:** type icon, size, progress with a percentage, a failed state with "Try again", and remove.

### Product kept over Figma
| Item | Figma | Product (used) |
|---|---|---|
| Field heights | about 2.375 / 2.75rem | sm 36 / md 40 / lg 48 |
| Value text | 1rem regular | 0.875rem medium (placeholder 0.875rem regular) |
| Field focus | Grey 0.25rem ring | Brand border + #f5f8ff 0.25rem ring |
| Hint text | 0.875rem grey-600 | 0.8125rem slate |
| Option text | 1rem | 0.875rem; selected option tinted #f5f8ff with a blue check |
| Date picker footer | Today, input, Cancel/Apply | Closes on pick |
| Day cell | 2.5rem circle | 2.25rem, 0.5rem radius |
| Upload prompt | "Drag & Drop your file … browse files" | "Click to upload or drag and drop" |

### Notes
- The date range picker is MUI X Pro. It shows a "Missing license key" watermark until `LUMBER_MUI_X_LICENSE` is set.
- The docs playgrounds and the Iconography filters now use the library's own Select, TextField and SearchField. The docs-only stand-ins are deleted.

## v2: Units are rem everywhere

Every length in the system is rem (16 = 1rem at the browser's default size), so the UI scales when someone enlarges their browser font. Hairlines (1px borders) stay 1px so they never blur or disappear.

- **Our CSS and tokens:** were already rem; the build guard rejects px.
- **MUI and MUI X internals:** these hard-code px in their own component styles (about 400 values). LumberProvider now gives MUI a style cache that rewrites every px length to rem before it reaches the page, so third-party styles are rem too. MUI breakpoints are in rem.
- **Runtime sizes:**
  - AvatarGroup overlap: set in rem.
  - Select menu width: converted to rem.
  - Text area: a plain `<textarea>`, because MUI's auto-sizing writes px heights inline.
- **Docs:**
  - Size tables, spec tables, labels, descriptions, the API notes and this file read in rem.
  - Measured values divide by the page's real root size.
  - Inline styles are rem.
- **Specs:** `specs/*.json` store rem; the conformance test converts to the px the browser reports before comparing.
- **Test:** `tests/units.mjs` fails on any px above 1px in any stylesheet, media query, inline style or visible text, on every page with its popups open. The only exception is the coordinates popups use to sit next to their trigger, which are measured at run time. `npm test` runs the build, units, conformance and both accessibility suites.

## v2: Batch 3b, selection and navigation molecules

FilterChip (+ group), Tag (+ group), DropdownMenu (+ Popup), SplitButton, Tabs (+ TabPanel), SegmentedControl, Breadcrumbs, Pagination, Stepper.

### Taken from Figma
- **Tags:** sizes sm/md/lg (1.5 / 1.75 / 2rem) with avatar, dot, count, close and checkbox (toggle) content. Radius is 0.375rem, so tags read differently from pill badges.
- **Tabs:** types underline, underline filled, button brand and button gray, in horizontal or vertical orientation. Sizes are sm (0.875rem text) and md (1rem).
- **Dropdown:** item description, shortcut and the account header.
- **Breadcrumbs:** home-icon crumb, slash separator, collapsed middle.
- **Pagination:** Previous/Next with text at full width.
- **Progress steps:** supporting text under each step, vertical orientation.

### Product kept over Figma
| Item | Figma | Product (used) |
|---|---|---|
| Filter chips | Grey outlined tags | Blue text; tinted chip with "Label: value", count and clear |
| Tab colours | Brand-700 text | Brand #2970ff text; 0.125rem underline (0.1875rem page-level) |
| Step icon | Featured-icon circles | Numbered 1.5rem dots, checks when done |
| Menu items | 0.5rem 0.625rem padding | 0.625rem 0.75rem padding, 0.375rem radius |

### Added from the product (2+ prototypes)
- **SegmentedControl variants:**
  - `neutral`: grey track, white active.
  - `bordered`: the Figma button group, tinted #f5f8ff active.
  - `dark`: active #111927; new token `color.background.inverse.bold`.
- **Split button:** the arrow width matches the button height (1.75rem at xs).

### Implementation notes
- The tab underline is CSS on the selected tab. MUI's indicator and scroll buttons measure in JavaScript and write px inline.
- The dropdown menu is Popover + MenuList, so the account header sits outside `role="menu"`.
- Tabs get unique ids automatically. `aria-controls` is set only when `idPrefix` links them to TabPanels.
- The forced-state test now hovers and focuses the same item that carries the forced state (for example, the first unselected tab).

## v2: Batch 3c, feedback and display molecules

SectionMessage, Banner (+ carousel), InlineMessage, Toast (useToast + ToastProvider), EmptyState, MetricCard (+ group), DetailList, AvatarItem, RecordPager, ChangeSummary, StatusMenuButton.

### Taken from Figma
- **Alerts:** a title, text, then link actions (Dismiss · View changes) and a close button. Banners take up to two button actions in a single row.
- **Notifications:** toast actions, plus a loading toast that the result replaces in place.
- **Metrics:** a trend badge with comparison text, a featured icon and a footer link.
- **Empty states:** a featured-icon tile and up to two buttons.

### Product kept over Figma
| Item | Figma | Product (used) |
|---|---|---|
| Section message | White card, coloured icon | Tinted fill and border per appearance |
| Empty state | Concentric-ring illustration | Dashed box with featured tile |
| Metric charts | Sparklines in cards | Deferred to the charts batch (not in the prototypes) |

### New from the product inventories (2+ prototypes or key pattern screens)
- **RecordPager:** "3 of 12" with arrows, for side panels.
- **ChangeSummary:** old value struck through with a red end date, new value in blue with its dates.
- **StatusMenuButton:** "Enabled ▾" pill in panel headers.
- **DetailList:** table, strip and stacked variants of the product's key/value rows.

### Implementation notes
- **LumberProvider:** the one exported from `@lumberfi/ui` now includes ToastProvider. `@lumberfi/theme` keeps the bare theme provider.
- **SectionMessage:** maps every appearance to a MUI severity. MUI defaults to success, which coloured information messages green.
- **Banner carousel:** inactive slides are dimmed to 80% (text stays above 4.5:1) and are inert, so their buttons cannot be focused.
- **Docs code blocks:** focusable, so keyboard users can scroll long lines.

## v2: Batch 4a, shell and navigation organisms

TopNavigation (+ Logo), SideNavigation, SubNavigation (the "run bar"), PageHeader, FilterBar, TableToolbar (+ BulkActionBar).

### Values (product, Figma has no equivalent or an older one)
- **TopNavigation:** grey #5e5e5e bar, 4.5rem tall, 1rem/600 white items, md shadow. Items fold into a menu below 36/56/76rem (container query).
- **SideNavigation:** 15rem wide, 0.875rem/600 items.
  - `neutral` (settings): active #eef2f6.
  - `brand` (reports): active #d1e0ff, a 0.1875rem #2970ff inset bar, #0040c1 text; search and collapsible groups.
- **SubNavigation:** #eef2f6 bar with a #cdd5df bottom border and the sticky shadow, in a three-column grid. Sizes lg 4rem (run pages) and md 3.5rem (lifecycle). Below 92.5rem the back link becomes an icon button.
- **PageHeader:** large 1.875rem (top-level and settings pages), medium 1.5rem (detail pages); breadcrumb, back button, status, actions, tabs.
- **TableToolbar:** 3.75rem tall, 0.75rem padding, #cdd5df bottom border. While rows are selected it becomes the bulk bar (#f5f8ff, "3 employees selected · Clear · actions"). A floating dark bulk bar is also available.

### Fixes found while building
- **Stepper:** upcoming step labels now use the subtlest grey (#4b5565). The placeholder grey fell under 4.5:1 on the grey sub-navigation bar.
- **SideNavigation:** the list renders as a `<div>` inside the `<nav>`, so there are no `<li>`-less `<ul>`s.

## v2: Batch 4b, data and overlay organisms

DataTable (MUI X DataGridPremium), Modal (Dialog), SidePanel (Drawer), Accordion, Card, FormSection, CheckboxTile.

### Values (product, Figma has no equivalent or an older one)
- **DataTable:**
  - Header: 3.5rem tall, #f8fafc background, 0.875rem/600 #4b5565 titles. Sorted columns turn the title #111927 and the arrow brand blue.
  - Rows: 3.5rem standard, 2.75rem compact. Text is 0.875rem #364152 with 0.75rem cell padding.
  - The table sits in a 0.75rem-radius box with a #cdd5df border. Selected rows are #f5f8ff.
  - The totals row is pinned to the bottom, #e3e8ef, 600 weight.
  - Supported features: column pinning, grouping, aggregation, detail panels, checkbox selection (with the toolbar becoming the bulk bar) and an empty state.
- **Modal:**
  - Widths: sm 30rem (confirmations), md 37.5rem (forms), lg 50rem (review tables), xl 60rem (pickers). Figma has 25 / 30 / 40rem; the product widths are kept.
  - 0.75rem radius and the lg shadow. Title 1.125rem/600, 1rem × 1.5rem header padding, footer actions right-aligned with 0.75rem gaps.
  - Destructive confirmations are `alertdialog`s at sm.
- **SidePanel:**
  - 30rem wide, title 1.5rem/600, optional record pager ("3 of 12") in the header.
  - `sunken` gives a #eef2f6 body with white cards and tabs under the header.
- **Accordion:**
  - `list`: rows in one box, 3rem headers. `cards`: separate 0.75rem-radius cards with 4rem headers.
  - Open headers are tinted #f5f8ff; hover is #f8fafc.
- **Card:** 0.75rem radius, #e3e8ef border, raised shadow, 1rem/600 title. `tinted` gives a #f8fafc header.
- **FormSection:** a title column of at most 17.5rem beside the fields, 2rem vertical padding, 51.75rem maximum width. `stacked` puts the title above the fields.
- **CheckboxTile:** 0.75rem radius, #cdd5df border (#9aa4b2 on hover). Checked: #2970ff border on #f5f8ff. Disabled: #f8fafc.

### Fixes found while building
- **DataTable header:** MUI X v9 ignores `--DataGrid-containerBackground` for header cells, so they rendered white. The theme now sets the header row, the pinned header cells and the filler gaps to #f8fafc.
- **Accordion hover:** `.Mui-expanded` came after `:hover` at the same specificity, so hovering an open header changed nothing. The order is reversed.
- **Units test:** DataGrid virtualisation measures columns and rows in JS and writes the results as inline px. Inline styles inside `.MuiDataGrid-root` are exempt and counted in the test output; px in the grid's stylesheet is still checked.

### Licence (resolved)
- **MUI X Premium licence key:** registered through `LumberProvider muiXLicenseKey`. It covers DataGrid Premium and the Pro pickers and expires 2027-08-10.
  - The key lives in the untracked `.env.local` (or the `LUMBER_MUI_X_LICENSE` environment variable), never in source.
  - The docs build injects it; product apps pass it to `LumberProvider` from their own environment (`VITE_MUI_X_LICENSE`).
  - The watermark is gone from every grid and picker.

## v2: Batch 4c, specialised organisms

Timeline, Calendar (month), Wizard (+ StepDots), NotificationCenter (+ NotificationItem, TaskItem), EmployeePicker and CheckPreview. Two molecules were added from the prototype inventory: PeriodNavigator (used on 59 screens) and SegmentedProgressBar (54 screens).

### Values (product; Figma has none of these)
- **PeriodNavigator:**
  - Bordered pill, 2.5rem (md) or 2.25rem (sm), #cdd5df border, 0.5rem radius, xs shadow.
  - Tertiary arrows around a 0.875rem/500 label. Next is disabled at the current period.
- **SegmentedProgressBar:**
  - 0.5rem #eef2f6 track, 0.25rem radius, 0.125rem gaps between segments.
  - Colours: regular #2970ff, overtime #f79009, double time #7a5af8, time off #15b79e. Two chart tokens were added: `color.chart.5` #15b79e and `color.chart.6` #f79009.
  - Legend: dot, label, percent, value.
- **Timeline:**
  - `rail` (push history, PTP): 0.125rem #e3e8ef line; 0.625rem tone dots with a 0.1875rem white halo. The current entry is 0.75rem with a tone ring. Title 0.875rem/600, time 0.75rem.
  - `list` (payout history, RE): bordered rows with an 0.5rem dot and the time on the right.
- **Calendar (month), from UNI requests:**
  - Weekday row #f8fafc, 0.75rem/600. Cells 6.75rem tall with 0.375rem padding; days outside the month are #fcfcfd. Today is a 1.375rem blue circle.
  - Event bars 0.6875rem/600 on the tone fill with a 0.1875rem left bar; past three, a "+N more" line.
  - The grid radius is 0.75rem (radius.large) rather than the prototype's 10px, to stay on the radius scale.
- **Wizard (RE recurring earnings):**
  - Full-width stepper, then the step body.
  - Footer with a #e3e8ef top border and 1rem padding: "Cancel" on the first step, otherwise "Prev: {step}"; 0.375rem dots (current #2970ff, done #84adff, upcoming #cdd5df); "Next: {step}", or the finish label on the last step.
  - Layouts: `page` and `panel`.
- **NotificationCenter (Tax Center V3 inbox):**
  - 25rem popover with a 0.75rem radius.
  - Collapsible sections with uppercase 0.75rem/600 headers and counts, and an optional info note.
  - NotificationItem: icon tile, 0.875rem/600 title, time, description, one action; unread items #f5f8ff.
  - TaskItem: stage, progress bar, "Cannot be cancelled" note, and actions (Retry and Open on failure).
- **EmployeePicker (ES "Select employees"):**
  - xl modal (60rem); All / Selected segmented tabs with counts; a 20rem search; filter chips.
  - Compact DataTable (2.75rem rows) with checkbox selection, 25rem tall. Selections survive search and tab changes.
  - The ES picker's 1rem radius is not kept: it uses the Modal radius (0.75rem), so there is one modal style.
- **CheckPreview:** ported from v1 unchanged (DLT 159 geometry, MICR positions, ABA checksum). Its CSS moved into theme classes on tokens, and the zoom control now uses IconButtons.

### Fixes found while building
- **Docs matrix CSS leaked into components that render their own tables.** `.dk-matrix td` set padding and vertical alignment inside the calendar. The docs selectors now match only the matrix's own cells (`.dk-matrix>*>tr>td`).
- **ProgressBar gained `hideLabel`.** The label becomes the accessible name only, for rows that already show the task name (TaskItem).
- **DataTable selection checkboxes had no accessible name.** MUI X v9 passes the input's name ("Select row") as `slotProps.htmlInput`, but Material's Checkbox reads `slotProps.input`. The Lumber grid checkbox now maps one to the other. It also sets the native `indeterminate` property instead of `aria-checked="mixed"`, which axe rejects on a native checkbox.
- **The empty DataTable put a `role="status"` inside `role="grid"`,** which a grid may not contain. EmptyState gained `live` (default true); the grid passes `live={false}` because it already exposes its row count.
- **CheckboxTile focus:** the tile's outline is the only focus ring; the inner checkbox no longer draws a second one.
- **a11y test:** the MUI X licence watermark (#b2b2b2) is reported as KNOWN next to brand blue, rather than failing the gate, until the licence key is set.
- **Conformance runs faster.** Checks at rest share one loaded fixtures page; only hover, click and focus checks open a fresh page. The fixtures page now holds ten DataGrids, so reloading it for each of about 550 checks took over 30 minutes.

## v2: Review fixes on the shell organisms (design review, batch 4a)

- **TopNavigation logo:** `Logo` now defaults to the real Lumber mark and wordmark. It is the 250 × 64 PNG that 10 of the 13 prototypes embed, shown at 1.875rem, as in the prototypes (30px). It is exported as `LUMBER_LOGO`; `src` is only for co-branding. The text-only fallback is gone.
- **SideNavigation group headers** are never smaller than their items:
  - Settings: 0.875rem/600 parent rows, children indented 0.75rem.
  - Reports: 1rem/600 groups (GL `.grp`).
  - The 1.25rem chevron points right when collapsed and down when open.
  - Before the fix, headers were 0.75rem caption text.
- **SubNavigation overlapped itself in narrow containers.** The side columns could shrink below their content, so the stepper, back button and actions were drawn on top of each other. The columns are now `minmax(max-content, 1fr)` and the bar scrolls rather than overlapping. Docs demos are no longer `position: sticky` inside the docs page.
- **Docs: wide organisms.** Bars, tables, calendars and wizards get a `wide` flag. Their configuration examples take a full-width row with the code below, and the playground preview stretches to the stage.
- **FilterBar:**
  - The toggle uses the funnel icon (`filter-funnel-01`).
  - The count is the Badge atom (sm, square, bold), as in the ES filter toggle.
  - With filters applied, the toggle gets a #2970ff border and #0040c1 text (RUN `.fbtn`; #0040c1 instead of #2970ff for AA).
- **FilterChip owns its picker.** With `options`, a chip opens its menu first and applies nothing until a choice is made. Single choice: picking applies and closes. Multiple: tick, then Apply (Clear empties the draft). Search appears above 8 options. It uses the same paper and options as Select. Before, the demo applied a value the moment the chip was clicked.
- **Button icon spacing, on every button.** MUI 7 adds a zero-width `::before` to Button for its loading API. With our 0.5rem gap it became an invisible first flex item, so every button had 0.5rem of extra space on the left. It was most visible with a leading icon (14 + 8 on the left against 14 on the right). The pseudo-element is removed.
- **Audit of every component page:** flex/grid containers with a gap and an in-flow pseudo-element, and buttons or chips whose left and right inner space differ.
  - The **icon-only Badge** was elongated with its icon off-centre (MUI's empty label and icon margins). It is now a centred circle or square.
  - Badge with close (10px left, tighter right) matches Figma and was left as is.
  - The step-button finding was a false positive from visually hidden text.

## v2: Review fixes, round 2 (data and overlay organisms)

- **CheckboxTile `controlPosition`:** the control sits at the start (left) by default, the usual product tile. With an icon it moves to the end so the icon leads. `controlPosition="start" | "end"` overrides either way.
- **DetailList values no longer break mid-number.** The label column was a fixed 12rem and values used `overflow-wrap: anywhere`, so "$1,530.00" split across lines in narrow containers (the accordion example). The label column now gives way first, and values only break between words.
- **SidePanel sizes are shares of the screen:**
  - sm 25%: summaries, push history, filters (480px at 1920).
  - md 50%: employee and record detail (960px).
  - lg 75%: editing, e.g. earnings in payroll V3 (1440px).
  - Minimums are 22.5rem (sm) and 37.5rem (md); the old `full` size is gone.
  - New `leading` slot for the employee avatar, and an `overlay` prop.
  - The demos show the three panels the product uses: push history, the employee pay panel (avatar, pager, tabs, summary, accordion cards) and the earnings editor (table with totals).
- **Menus inside modals and panels opened behind them.** `layer.dropdown` was 40, below the blanket (50) and modals (60). It is now 65, so menus, selects and pickers always open above the surface they belong to. This affected the product, not only the docs.
- **Overlay (new molecule, MUI Backdrop):** the blanket scrim (`color.blanket`, `layer.blanket`). Modal and SidePanel draw it and take `overlay={false}` to turn it off. `contained` covers a positioned parent, for blocking loaders over a card or section.
- **DataTable pinned-column shadow uses MUI X's own behaviour.**
  - MUI X's scroll shadow (`pinnedColumnsSectionSeparator`, default `border-and-shadow`) is one element at the pinned edge. It appears only once the grid is scrolled away from the start (`--hasScrollStart`) and is absent at rest. The theme only tints it: slate, 20%, 0.5rem.
  - **Why it never showed before:** the grid's empty filler cell (`.MuiDataGrid-cellEmpty`) took our 0.75rem cell padding. That made every grid scroll sideways by 24px that MUI X doesn't count, so it never knew the grid scrolled and never drew its shadow. The filler cell now has no padding, and the last column's resize handle (which hung 5px past the content) is hidden.
  - Earlier attempts (a shadow per cell, then a gradient drawn over the grid) are removed.
  - The docs have a "Pinned column + scroll" row with enough columns to scroll.

## v2: Material v9, DataTable Premium unlock, foundations (scale-up phase A + D)

### Material UI v9 (from 7.3)
- `@mui/material` and `@mui/system` 9.6. MUI X 9.18 (grid, pickers) supports v9; Charts and Tree View do too.
- **Breaking changes handled:**
  - Removed Alert classes → `.MuiAlert-standard.MuiAlert-color*`.
  - Tabs `flexContainer` → `list`.
  - StepConnector `lineVertical` → `vertical .line`.
  - OutlinedInput `inputMultiline` → `.MuiInputBase-multiline > .MuiInputBase-input`.
  - AvatarGroup `additionalAvatar` → `surplus`.
  - Checkbox `inputRef`/`inputProps` → `slotProps.input`.
  - Autocomplete `renderTags` → `renderValue`; `params.InputProps`/`inputProps` → `params.slotProps.input`/`htmlInput`.
- **Behaviour changes, no action needed:**
  - Stepper renders `<ol>/<li>` with roving focus.
  - Menus and tabs move `tabindex` with focus.
  - Backdrop no longer sets `aria-hidden`.
  - Dialog `disableEscapeKeyDown` removed (we already used `reason`).
- **Regression the tests caught:** the Alert colour fallbacks became more specific than `data-lds-appearance`, so "neutral" turned blue. The fallbacks now apply only without a Lumber appearance.
- **Unlocked by v9:** NumberField and Menubar (phase C).

### DataTable: Premium features
- **On by default on every table:**
  - Column resizing.
  - Column reordering (drag headers).
  - The column menu with **Edit columns** (show, hide, reorder; search columns; Show all; Reset).
  - Opt out with `columnsMenu` / `reorderColumns` / `resizeColumns`.
- **Toolbar parts** that drive the grid through a shared context (put them in TableToolbar):
  - `DataTableColumnsButton`.
  - `DataTableFiltersButton`: rule-based filters, any or all, with the applied count.
  - `DataTableExportMenu`: Excel (Premium), CSV, print.
  - `DataTableUndoRedo`.
  - `DataTableViews`: saved views restore columns, sort and filters; "Save view" exports the current layout.
- **Editing** (`column.editable`, `editor: text | number | select | date`, `options`, `validate`, `onRowUpdate`):
  - A failed validation keeps the cell in edit, with a red border and the message underneath.
  - Undo and redo are automatic (Ctrl+Z / Ctrl+Shift+Z).
  - Number editors have no browser spinners.
- **Other new options:**
  - `cellSelection`: spreadsheet ranges; copy, and paste into editable cells (Premium).
  - `column.group`: header groups ("Hours" over Regular / Overtime).
  - `treeData`: jobs → cost codes (Pro).
  - `dataSource`: server-side rows (Pro/Premium).
  - `listView` + `listBreakpoint`: cards in narrow containers (Pro).
  - `column.hidden` / `hideable` / `filterable`.
  - `total: 'size'` (count).
  - `initialState`.
- **Lumber look inside MUI X's own panels:**
  - **Icons:** every icon slot (~45) uses Lumber icons.
  - **Checkboxes:** the grid checkbox renders MUI X's labels (the Edit columns list had lost its column names).
  - **Buttons:** panel buttons map to our hierarchy (contained = primary, outlined = secondary, text = tertiary-gray). Before the fix, "Add rule" and "Reset" were solid blue.
  - **Wording:** product wording via `localeText` ("Edit columns", "Advanced filters", "Add rule", "Condition", "Download Excel"…).
- **Fixes found while building:**
  - Totals cells were MUI X's primary blue; they are now dark text, semibold.
  - Columns without a total showed "—" in the totals row; they are now blank.
  - The "Total Rows: n" footer is hidden.

### Foundations
- **Density:** `LumberProvider density="compact"`. Buttons, icon buttons, fields, selects and tables default to their compact sizes together; explicit sizes win.
- **Motion:** MUI's transition durations and easing now come from the motion tokens (fast 120ms, medium 160ms, slow 220ms; standard and panel curves). Collapse, Fade, Slide, Drawer and Dialog follow them.

## v2: Charts and gap components (scale-up phases B + C)

### Charts (MUI X Charts Premium package; community chart types, so no watermark)
- **New components:**
  - `BarChart`: single, grouped, stacked or horizontal.
  - `LineChart`: with an optional area.
  - `DonutChart`: total in the hole; legend with value and share.
  - `Sparkline`: inside MetricCard's footer or table cells.
  - `Gauge`: amber at 80%, red at 100% (configurable).
- **Shared rules:**
  - Colours follow the chart tokens in a fixed order: blue, amber, purple, teal, pink, orange.
  - Values use our formatters (currency, hours, percent, number), compact on axes ($194K).
  - Sizes are in rem, converted to MUI X's pixel props at runtime (`useRootPx`, now shared with DataTable).
  - Tick labels go through `tickLabelStyle`, so labels never overlap.
  - Slate grid lines.
  - The tooltip is the Lumber popup style.
  - Loading is a skeleton.
  - Every chart is a `figure` named by its label, with a visually hidden data table for screen readers.
- **Deferred:** Heatmap, Funnel, zoom and export (licensed). Add when a dashboard needs them.

### Gap components
- **NumberField:** MUI v9's NumberField is a recipe on Base UI (`@base-ui/react`), not a Material export (the same goes for Menubar).
  - It is built on Base UI NumberField inside the Lumber field box.
  - It supports min/max/step (Shift ×10), − + steppers, and Intl formatting for currency ($42.50), hours (8 hr) and percent (4%).
- **ChipToggleGroup:** HOL `.hc-chipbtn` on ToggleButtonGroup. 2.5rem chips. On: #2970ff border with #f5f8ff fill and #0040c1 text (#0040c1 for AA). Multiple or single.
- **Slider:** single or range, marks, value in the label row. Brand track on an #e3e8ef rail; 1.25rem white thumb with a brand ring.
- **List:**
  - Rows with an avatar or icon tile, two lines, meta and action buttons; boxed or plain, md or sm.
  - Selectable rows are checkboxes or radios. A listbox may only contain options, so a listbox could not have held the actions.
  - It replaces the prototypes' FileItem, SelectableList and ActionList.
- **SimpleTable** (MUI Table): short static breakdowns with a totals row, in the DataTable look.
- **Popover:** non-modal details or a short form next to its trigger.
- **DateTimePicker, TimeRangePicker (Pro), DateTimeRangePicker (Pro):** on the same trigger field as DatePicker.
- **TreeView** (Rich Tree View Pro): navigate or checkbox-select (parents follow children); drag to reorder.
  - Virtualisation is off: Pro's virtualised tree put the tree role on an inner element, so treeitems had no tree parent.
- **Select:**
  - `loadOptions`: server search, debounced, "Loading…".
  - `creatable`: "Add “…”".
  - The trigger remembers labels for options no longer in the list.
- **Theme:** every MUI Checkbox now defaults to the Lumber box, including those MUI X renders inside trees and grids, which were Material icons.

### Fixes found while building
- **MUI v9 Stepper:** a Stepper with StepButtons is a `tablist`. Ours mixed StepButtons (done steps) with plain labels, which axe flags as invalid. With `onStepClick`, every step is now a StepButton and steps not yet reached are disabled.

## Side panel rebuilt from the product panels (review round 3)

The side panel is a frame. Its content comes from the library. The docs demos were invented (KPI cards, a generic earnings list). Each is now a rebuild of a real panel, shown on a scaled 1920 × 1080 screen with the page it opens from:

| Demo | Prototype | Size | Body |
|---|---|---|---|
| Record detail | Holiday calendar v3 detail panel | sm | white; plain PanelSections over bordered DetailLists; RecordPager; Edit pay rules / Done |
| Activity history | GL history drawer | sm, no overlay | Timeline; Export CSV |
| Request review | Time off request drawer | md | sunken; eyebrow + StatusDot; stacked DetailList; SectionMessage + MetricCards; Reject / Approve |
| Configuration form | Vacation payout configuration | md | sunken; field cards; empty SimpleTable + Add override |
| Employee record | Users employee panel | md | sunken; StatusMenuButton; dark SegmentedControl tabs; tables with row menus |
| Filing record | Tax Center filing drawer | md | sunken; eyebrow, badge, Export PDF; underline tabs; right-aligned DetailList; Close on the left |
| Employee pay | Payroll V3 employee drawer | lg | avatar + Manual payment toggle; tabs; DetailList strip; card Accordions with SimpleTable |

Library additions:
- `SidePanel.eyebrow`.
- `PanelSection` (card | plain), matching the product's `.pcard`: 1rem radius, padding 1.25rem 1.25rem 1.5rem, title over a divider.
- `DetailList.bordered` and `DetailList.valueAlign="end"`.
- `SimpleTable.emptyText`.

The Tax Center jurisdiction panel has its own navigation inside the panel. It is a template, not a SidePanel configuration, and is left for batch 5.

## Review round 3: accordion states, full tokenisation, prototype pass

### Decisions
| Item | Decision | Why |
|---|---|---|
| Accordion header | **tinted** (default): white closed → `color.background.neutral` (#eef2f6) open → `neutral.hovered` (#e3e8ef) on hover. **plain**: white in every state, `neutral.subtle` on hover | Design lead; the open section stands out while people work through it |
| Accordion header action | `actions` slot rendered beside the header button | A button inside the header button fails axe (nested-interactive) |
| Top nav current section | Solid `color.background.topbar.selected` #262626 | GL (#2b2b2b) and time off (#262626 final override) both use a dark pill; v2 had the translucent hover colour |
| Filters panel | New organism `FiltersPanel` | The same panel appears in payroll run, time off and timesheets |
| Filter options | Plain rows (no box per option) | 2 of 3 prototypes; time off boxes each option |
| Dark segmented control | One colour: `color.background.inverse.bold` | Prototypes use #000, #1d2939 and a slate grey |

### Tokenisation
- Every value in the theme and in component sources now comes from a token. `scripts/token-audit.mjs` runs first in `npm test` and fails on any raw rem, em, %, ms, hex, rgb, font weight or line height. Before: 665 raw values; after: 0.
- `tv()` and `hex()` throw on an unknown token name, so a typo cannot ship as an empty CSS variable.
- New global steps:
  - `space.125` (10px), `space.175` (14px), `space.225` (18px), `space.275` (22px), `space.350` (28px), `space.450` (36px) and `space.700` (56px).
  - Border-compensation steps: `space.0125`, `.0375`, `.0625`, `.0875`, `.1125`, `.1375` and `.1875` (a standard step plus or minus 1px).
  - The `font.size.*`, `font.line-height.*` and `font.letter-spacing.caps*` scales.
  - `border.width.medium` and `border.width.indicator`.
  - `size.control.xxsmall`, `size.icon.xsmall`, `size.dot*`, `size.menu.min`, `size.popover`, `size.tooltip.max` and `size.prose*`.
  - `motion.duration.slower` and `color.background.topbar.selected`.
- New **component** tier (`component.<name>.<part>`): geometry that belongs to one component, such as the calendar cell, cheque layout, picker widths, collapse thresholds, the filters rail and badge count heights. It is shown on Foundations → Design tokens → Component.

### Prototype updates to make (so the prototypes match the system)
1. GL readiness and Payroll V3 employee drawer: open accordion headers turn grey (`#eef2f6`), with hover `#e3e8ef`.
2. GL (`.nav-item.on` #2b2b2b) and time off (three competing `.nav-item.on` rules): current section #262626.
3. Side panels: 460 / 720 / 760 / 820 / 880 / 1440 / 1664px become 25% / 50% / 75% of the screen.
4. Time off filters panel: plain option rows, as in payroll run and timesheets.
5. Dark segmented tabs (vacation pay #000, payroll run #1d2939, review payroll slate): one colour, `color.background.inverse.bold`.
6. Payroll V3 employee drawer: "Add earning" sits beside the accordion header, not inside it.
