# @lumberfi/ui

## 2.0.0-alpha.1

### Major changes

- First release of Lumber UI v2 on MUI 9 and MUI X 9 Premium: 78 documented components across atoms, molecules and organisms, plus the Lumber theme and tokens.
- Every value in the theme and components comes from a token. The token audit fails a build on any raw value.
- New: FiltersPanel; SidePanel `eyebrow`, `bodyPadding` and `PanelSection`; Accordion `headerAppearance` (tinted, plain) and `actions`; DetailList `bordered` and `valueAlign`; SimpleTable `emptyText`; FilterBar `onMoreFilters`.
- Top navigation: the current section is a solid dark pill (`color.background.topbar.selected`).
- Date picker: days outside the month use `color.text.placeholder` (AA contrast).
