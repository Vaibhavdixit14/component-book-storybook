# component-book — Components reference

**Managed by the `component-book` package.** On every `npm install component-book`, `postinstall` copies this file to the **consumer project root** and overwrites any existing copy. Do not edit `COMPONENT_BOOK.md` in consumer repos (e.g. the dashboard) — change props, components, and docs in the [component-book](https://github.com/zujonow/component-book) repo; the next install regenerates this file.

Dashboard-only components (not in this package) are documented in `Components.md` in the dashboard repo.

**Release workflow:** edit components in component-book → tag + push → dashboard bumps `package.json` tag → `npm install`. See `docs/RELEASE.md` in the component-book repo.

- **Package:** `github:zujonow/component-book` — pin a release tag in your app's **`package.json`** (`dependencies.component-book`), then `npm install`.
- **Skip auto-copy:** `COMPONENT_BOOK_SKIP_POSTINSTALL=1 npm install component-book`

## Quick start

```bash
# Pin the tag in package.json, e.g. "component-book": "github:zujonow/component-book#<tag>"
npm install
```

```tsx
// app/layout.tsx
import "component-book/styles";
import { ComponentBookProvider } from "component-book";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>
        <ComponentBookProvider theme={{ brand: "videosdk" }}>
          {children}
        </ComponentBookProvider>
      </body>
    </html>
  );
}
```

**Brands:** `theme={{ brand: "videosdk" }}` (purple, rounded) or `theme={{ brand: "zeroruntime" }}` (blue, square corners). See `docs/THEMING.md` in the package.

**Disabled cursor:** `component-book/styles` gives every disabled control a not-allowed cursor: native `:disabled` elements (re-enabled for hover, since they never fire clicks), `aria-disabled="true"` and Radix `data-disabled`. No per-component `cursor-not-allowed` is needed.

**Breadcrumb root:** pass `breadcrumbRoot={{ label: orgName, href }}` to `ComponentBookProvider` and every `HeaderComponent` starts its trail with it. Pages pass only the levels between the org and the current page (the current page is the heading, never in the trail); every level ends with "/", and trails longer than 4 levels collapse the middle to "…".

```tsx
import { ButtonComponent, InputComponent, toastMessage } from "component-book";
```

## Exported components (51)

ActionConfirmModal, AvatarComponent, BulkActionBar, ButtonComponent, CheckboxGroupCards, CheckboxGroupComponent, Chip, ColumnManager, Copy, DatePickerDemo, DeprecationNotice, Dropdown, DropdownButton, FilterCalendar, FilterCheckbox, FilterComponent, FilterDateRange, FilterInput, FilterRadio, FilterSelect, FilterValueDropdown, FormLabelComponent, HeaderDetaills, IconButtonComponent, InputComponent, JsonEditor, LabelComponent, ModalComponent, NewBadgeComponent, NoData, Notification, PhoneInput, PlayerComponent, PopoverActionButton, PopoverComponent, ProgressBar, RadioGroupCards, RadioGroupComponent, RangeSliderComponent, SectionHeader, SelectCheckbox, SelectComponent, SideBarComponent, Skeleton, SkeletonGroup, StatCard, StatCardGroup, Stepper, SwitchComponent, TabComponent, TagChip, ToogleSwitch, ToogleSwitchItem, ToolTipComponent, TriggerWrapper, VideoPlayer, toastMessage, TableV2, createSelectColumn, SortHeader, Checkbox, SidebarContext, Link, ComponentBookProvider, useComponentBook, theme utilities.

---

## Components/v1 reference

Import from `component-book` (not dashboard `@/components/v1` paths below).

### ActionConfirmModal

File: `components/v1/ActionConfirmModal.jsx`
Props:

- `open` (boolean): Controls visibility.
- `setOpen` (function): Called to close the modal (`false`).
- `onConfirm` (function | undefined): Invoked after the modal closes; may be async.
- `onCancel` (function | undefined): Invoked on cancel/close before `setOpen(false)`.
- `title` (string): Default `"Are you sure you want to delete this ?"`.
- `message` (string): Default `"Killing this may affect the people in the meeting"`. Rendered as modal subtitle.
- `confirmText` (string): Default `"Delete"`.
- `cancelText` (string): Default `"Cancel"`. If falsy, secondary action is omitted.
- `confirmClassName` (string | undefined): Passed to primary action `className` (when supported by `ModalComponent`).
- `confirmButtonType` (string): Default `"destructive"`. Primary button `type`.
- `cancelButtonType` (string): Default `"secondary"`. Secondary button `type`.
  Notes: Thin wrapper around `ModalComponent` with `showSeparator={false}`.
  State: none.

### AvatarComponent

File: `components/v1/AvatarComponent.jsx`
Props:

- `src` (string | undefined): Image URL. If missing, shows the first letter of `name` (SemiBold, `U` when empty) as `role="img"` named by `name`.
- `name` (string | undefined): Used for initials and `alt`.
- `size` ("xs" | "small" | "default" | "large" | "medLarge" | "extraLarge"): Default `default` (24 / 32 / 40 / 48 / 60 / 80px).
- `type` ("round" | "square"): Default `round`. Square uses `--radius-fixed-sm` (4px in both brands).
- `displayType` ("primary" | "secondary"): Default `primary`.
- `showHoverIcon` (boolean): Default `false`, shows pencil overlay on hover.
- `onClick` (function | undefined): If present, cursor becomes pointer.
- `className` (string | undefined).
  State: none.

### BulkActionBar

File: `components/v1/BulkActionBar.jsx`
Props:

- `count` (number): Rows ticked on the table. The bar renders nothing when this is 0 and `allMatching` is false.
- `totalMatching` (number | undefined): Rows matching the current filters, for the "Select all N matching" link.
- `allMatching` (boolean): Default `false`. When true the bar shows `totalMatching` as selected and hides the link.
- `onSelectAllMatching` (function | undefined): Shows the "Select all N matching" link when set and `totalMatching > count`.
- `onClear` (function | undefined): Shows the X button that clears the selection.
- `children` (node | undefined): Action buttons (e.g. Copy IDs, Export).
- `className` (string | undefined): Use it to position the bar, e.g. `absolute bottom-4 left-1/2 -translate-x-1/2`.
  State: none.

- The "Select all N matching" link uses the theme primary colour (`text-primary`).
### ButtonComponent

File: `components/v1/ButtonComponent.jsx`
Props:

- `type` ("primary" | "secondary" | "destructive" | "text" | "outlined" | "outlined-destructive" | "link"): Default `primary`.
- `size` ("xs" | "small" | "default" | "large"): Default `default`.
- `label` (string | node): Button text.
- `unstyled` (boolean): Default `false`. Skips type styling.
- `loadingLabel` (string): Default `"Loading..."`.
- `isLoading` (boolean): Default `false`. Disables button, swaps label/spinner, and **also disables all hover effects**.
- `disabled` (boolean): Default `false`. When `true`, the button is non-interactive and **does not show any hover effects**.
- `onClick` (function | undefined).
- `LeftIcon` / `RightIcon` (React component | undefined).
- `BtnIcon` (React component | undefined): Used when `isIconButton` is true.
- `link` (string | undefined): Only used when `type="link"`.
- `isIconButton` (boolean): Default `false`.
- `className` (string | undefined).
- `IconClassName` (string | undefined): Additional classes for the icon.
  State: none.

### CheckboxGroupCards

File: `components/v1/CheckboxGroupCards.jsx`

Multi-select counterpart of `RadioGroupCards`: bordered cards with title + optional description and a checkbox on the right.

```jsx
<CheckboxGroupCards
  dataArr={[
    { name: "Recording", value: "recording", description: "Store session recordings" },
    { name: "Transcription", value: "transcription" },
  ]}
  values={selected}
  onChange={setSelected}
/>
```

Props:

- `dataArr` (array): Each item `{ name, value, description?, disabled? }`.
- `values` (array): Selected values. Default `[]`.
- `onChange` (function): Receives the full updated array (values as strings).
- `containerClass` (string): Outer wrapper classes.
- `className` (string | undefined): Card list classes (default `flex flex-col gap-3`).
- `cardClassName` (string | undefined): Extra classes on each card.
  State: none (controlled).

### CheckboxGroupComponent

File: `components/v1/CheckboxGroupComponent.jsx`

One component for both **single** and **group** checkboxes — same checkbox UI; only `dataArr` length and how you read `values` / `onChange` differ.

**Single checkbox** — one option in `dataArr`; treat checked state as `values.includes(value)`:

```jsx
<CheckboxGroupComponent
  dataArr={[{ name: "Loop audio", value: "loop" }]}
  values={enabled ? ["loop"] : []}
  onChange={(vals) => setEnabled(vals.includes("loop"))}
/>
```

**Checkbox group (multi-select)** — multiple options; `values` holds every selected `value`; `onChange` receives the full updated array:

```jsx
<CheckboxGroupComponent
  name="Enabled Modes"
  dataArr={[
    { name: "Mode A", value: "a" },
    { name: "Mode B", value: "b" },
  ]}
  values={selectedModes}
  onChange={setSelectedModes}
  optionClass="flex-col"
/>
```

Props:

- `dataArr` (array): Options to render. Each item:
  - `value` (string, required): Unique id used in `values` / `onChange`.
  - `name` (string | React node, required): Label beside the checkbox. Strings use default `<p>` label styles; non-string nodes render in a flex label wrapper (for custom row content).
  - `disabled` (boolean, optional): Disables only this option (greyed out, not clickable). Combined with group-level `disabled`.
  - `optionClass` (string, optional): Extra classes on the option row wrapper. Default row layout is `flex-row justify-start`. Example: card row with `flex-row-reverse` for checkbox-on-the-right layouts.
- `values` (array): Selected `value` strings. Default `[]`.
- `onChange` (function): `(newValues: string[]) => void` — toggles the clicked option in/out of the array.
- `name` (string | undefined): Optional group heading above the list.
- `containerClass` (string): Default `""`. Wrapper around the whole group.
- `isInfo` (boolean): Default `false`. When `name` is a string, uses muted info label styles (`text-(--text-tertiary)`, 12px).
- `optionClass` (string): Default `""`. Classes on the flex container that wraps all options (e.g. `flex-col gap-2` for a vertical stack).
- `disabled` (boolean): Default `false`. Disables every option in the group.

Notes:

- Backward compatible: existing callers only need `value` + string `name`; optional `disabled` / `optionClass` on items are additive.
- Do not add a separate single-checkbox v1 primitive unless you need a boolean `checked` / `onChange` API; one-item `dataArr` is the standard pattern in this repo.

State: none.

### Chip

File: `components/v1/Chip.jsx`
Props:

- `label` (string | node).
- `LeftIcon` (React component | undefined).
- `selectedLabel` (string | node | null): Default `null`. Shows active state.
- `onCancel` (function | undefined): Triggered on X icon click.
- `onClick` (function | undefined): Triggered on main area click.
- `showCancel` (boolean): Default `true`.
- Keyboard: focusable `role="button"`; Enter/Space calls `onClick`, Backspace/Delete calls `onCancel` when a value is selected. Named `label: selectedLabel` when both are strings.
  State: none.

### ColumnManager

File: `components/v1/ColumnManager.jsx`
Props:

- `columns` (array): `{ id, label, locked? }`. Locked columns are always shown, have no switch and can't be dragged.
- Each row's show/hide control is the shared `SwitchComponent` (named "Show {label}").
- `visibility` (object): `{ [id]: boolean }` — same shape as TanStack `columnVisibility`; a missing id is shown.
- `order` (array | undefined): Column ids in display order (TanStack `columnOrder`). Defaults to `columns` order; ids missing from it go last.
- `onChange` (function): `({ visibility, order }) => void`, called on every switch toggle or drop (no Apply).
- `onReset` (function | undefined): Shows the "Reset to default" link when set.
- `title` (string): Default `"Columns"`.
- `hint` (string): Default `"Drag to reorder. Saved to your account only."`.
- `hiddenLabel` (string): Default `"Hidden"`. Heading above switched-off columns.
- `resetLabel` (string): Default `"Reset to default"`.
- `trigger` (node | undefined): Custom trigger; defaults to an outlined icon button.
- `align` ("start" | "center" | "end"): Default `"end"`.
  Notes: Shown columns are drag-to-reorder (native HTML5 drag); hidden columns are listed under the `hiddenLabel` heading. Persisting the layout is up to the consumer.
  State:
- `open`, `dragId`.

### Copy

File: `components/v1/Copy.jsx`
Props:

- `value` (string): Text to be copied to clipboard. Default `""`.
- `label` (string): Accessible name and tooltip text. Default `"Copy"` (e.g. `"Copy code"`, `"Copy API key"`).
- `className` (string | undefined).
- `iconClassName` (string | undefined).
  Renders a 24×24 `<button>`; don't nest it inside another button or link.
  State:
- `copied` (boolean): `true` for 1.5 seconds after copying.
- `open` (boolean): Controls the tooltip visibility.

### DatePickerDemo

File: `components/v1/DatePickerDemo.jsx`
Props:

- `date` (Date | null).
- `onDateChange` (function).
- `TriggerButton` (React component): Default `InputComponent` if omitted.
- `open` (boolean).
- `setOpen` (function).
- `placeholder` (string): Default `"Select date"`.
- `dateFormat` (string): Default `"dd/MM/yyyy"`.
- `toDate` / `fromDate` (Date | undefined).
- `disabled` (boolean | function | undefined).
- `mode` (string): Default `"single"`.
- `showOutsideDays` (boolean): Default `true`.
- `triggerClassName` (string | undefined).
- `showClear` (boolean): Default `false`.
- `onClear` (function | undefined).
  State: none (controlled).

### DeprecationNotice

File: `components/v1/DeprecationNotice.jsx`
Props:

- `className` (string): Default `""`. Appended to outer wrapper.
  Notes: Renders a warning `Notification` banner for legacy “Manage Existing” surfaces (no CTA).
  State: none.

### DropDownComponent (Dropdown)

File: `components/v1/DropDownComponent.jsx`
Export: named `Dropdown` from `DropDownComponent.jsx`.
Props:

- `open` (boolean).
- `setOpen` (function).
- `trigger` (node).
- `items` (array). Each item `{ id, label, value?, badge?, disabled?, icon?, subItems?, subLeftIndicator?, subSelectionMode? }`. `icon` is a Lucide component type, not JSX.
- `leftIndicator` ("checkbox" | "radio" | "tick" | "none" | "icon"): Default `"none"`. When an item has `icon`, that row uses icon mode with a selection dot.
- `tickWithIcon` (boolean): Default `false`. For `leftIndicator="tick"`, keeps the item's `icon` on the left and still shows the tick on the right for selected items. Off by default so existing menus are unchanged.
- `selectionMode` ("single" | "multi"): Default `"single"`.
- `searchable` (boolean): Default `false`.
- `maxHeight` (string): Default `"240px"`.
- `onSelect` (function): `(item) => void`.
- `selectedIds` (array | Set | undefined): Controlled selection. If omitted, uses internal set.
- `align` ("start" | "center" | "end"): Default `"start"`.
- `side` ("top" | "right" | "bottom" | "left" | undefined).
- `sideOffset` (number): Default `6`.
- `triggerClassName` / `contentClassName` / `leftIndicatorClassName` / `menuItemClassName` (string | undefined).
- `triggerOnOpenChange` (function | undefined): `(isOpen) => void`, fires when menu opens/closes.
- `header` (node | undefined): Content above the item list.
- `footer` (node | undefined): Content below the item list.
- `showArrow` (boolean): Default `false`. When `true`, renders a Radix `DropdownMenu.Arrow` (tooltip-style layered border + fill) and uses `overflow-visible` on the panel so the caret is not clipped. Opt-in only — existing menus are unchanged unless this prop is set.
- `arrowFillClassName` (string): Default `"fill-(--bg-surface-raised)"`. Inner arrow fill (Tailwind class).
- `arrowBorderClassName` (string): Default `"fill-(--border-subtle)"`. Outer arrow stroke/border (Tailwind class).
  Notes: For custom panels (e.g. feedback form), pass `items={[]}` and put the form in `header` / `footer`; hide the empty item list with `contentClassName` such as `[&>div.overflow-y-auto]:hidden`. Pair `showArrow` with `side` / `align` / `sideOffset` so the caret points at the trigger (e.g. `side="bottom"`, `align="end"`).
  State:
- `internalSelected` (Set), `query` (string), `hoveredItemId` (string | number | null).

### DropdownButton

File: `components/v1/DropdownButton.jsx`
Props:

- `label` (string): Button label.
- `buttonType` (ButtonComponent `type`): Default `"secondary"`.
- `buttonSize` (ButtonComponent `size`): Default `"default"`.
- `align` ("start" | "center" | "end"): Default `"end"`. Passed to `Dropdown`.
- `className` (string | undefined): Button wrapper class.
- `options` (array): Default `[]`. Each option `{ id?, label, color?, icon?, disabled?, onClick? }`. `onClick` runs when the option is selected.
  Notes: Composes `ButtonComponent` + `Dropdown` with internal open state.
  State:
- `open` (boolean).

### FilterCalendar

File: `components/v1/FilterCalendar.jsx`
Props:

- `value` (Date | null).
- `onApply` / `onCancel` (function).
- `label` (string).
- `TriggerComponent` (React component).
- `chipState` (string | undefined).
- `leftIcon` (React component): Default `Plus`.
- `selectedLabel` (string | undefined).
- `toDate` / `fromDate` / `disabled` (Date/function | undefined).
- `dateFormat` (string): Default `"MMM dd, yyyy"`.
- `placeholder` (string): Default `"Today or past dates"`.
- `disableFutureDates` (boolean): Default `true`.
- `showClear` (boolean): Default `false`.
  State:
- `selectedDate`, `open`, `isCalendarOpen`.

### FilterDateRange

File: `components/v1/FilterDateRange.jsx`
Props:

- `startDate` / `endDate` (Date | number | string | undefined): Applied range. Coerced with `new Date(+value)` when open.
- `onApply` (function | undefined): `( { startDate, endDate } ) => void` with stringified ms timestamps.
- `onCancel` (function | undefined): Chip cancel handler.
- `label` (string): Default `"Date range"`.
- `TriggerComponent` (React component): Chip trigger; receives `label`, `state`, `LeftIcon`, `selectedLabel`, `onClick`, `onCancel`, `ref`, etc.
- `chipState` (string | undefined).
- `leftIcon` (React component): Default `Plus`.
- `selectedLabel` (string | node | undefined): Overrides auto-formatted range label on the chip.
- `disableFutureDates` (boolean): Default `true`.
- `disablePastDates` (boolean): Default `false`.
- `minDate` (Date | number | string | undefined): Earliest selectable day, coerced with `new Date(+value)`. Earlier days are disabled, and the month/year dropdowns and arrows start at its month.
- `includeTime` (boolean): Default `false`. Shows start/end time inputs for range mode.
- `mode` ("range" | "single"): Default `"range"`. Single mode applies same ms for start and end.
- `presets` (array | undefined): `{ value, label }`. When set, the popover opens on this list plus a final "Custom range…" row that switches to the calendar (with a Back button). Rows use the same styles as `Dropdown` menu items (pointer cursor, hover background, tick on the selected one). Omit it for the plain calendar.
- `selectedPreset` (string | null | undefined): Ticked preset. When empty and `startDate`/`endDate` are set, "Custom range…" is ticked.
- `onPresetSelect` (function | undefined): `(value) => void`; the popover closes right away (no Apply).
- `customRangeLabel` (string): Default `"Custom range…"`.
  State:
- `open`, `showCalendar`, `range`, `singleDay`, `startTime`, `endTime`.

### FilterCheckbox

File: `components/v1/FilterCheckbox.jsx`
Props:

- `options` (array): Array of objects with `value` and `label`.
- `value` (array): Array of selected values.
- `label` (string).
- `TriggerComponent` (React component).
- `chipState` (string | undefined).
- `leftIcon` / `selectedLabel` (node | undefined).
- `onApply` / `onCancel` (function).
- `hasActiveFilters` (boolean | undefined).
- `onClearAllFilters` (function | undefined).
  State:
- `selectedOptions`, `open`.

### FilterComponent

File: `components/v1/FilterComponent.jsx`
Export: `FilterComponent` (popover filter using `SelectComponent` in the panel).
Props:

- `options` (array): `{ value, label, placeholder? }` for `SelectComponent`.
- `value` (any): Selected value.
- `label` (string).
- `TriggerComponent` (React component).
- `chipState` / `leftIcon` / `selectedLabel` (any).
- `onApply` (function): `(selectedValue) => void`.
- `onCancel` (function | undefined).
  State:
- `selectedOption`, `open`.

### FilterRadio

File: `components/v1/FilterRadio.jsx`
Props:

- `options` (array): `{ value, label }`.
- `value` (string): Default `""`. Selected value.
- `label` (string).
- `TriggerComponent` (React component).
- `chipState` / `leftIcon` / `selectedLabel` (any).
- `onApply` (function): `(selectedValue) => void`.
- `onCancel` (function | undefined).
  State:
- `selectedOption`, `open`.

### FilterSelect

File: `components/v1/FilterSelect.jsx`
Export: `FilterSelect` (checklist UI in the panel).
Props:

- `options` (array): `{ value, label }`.
- `value` (any): Default `""`.
- `label` (string).
- `TriggerComponent` (React component).
- `chipState` / `leftIcon` / `selectedLabel` (any).
- `onApply` (function): `(selectedValue) => void`.
- `onCancel` (function | undefined).
  Notes: Same filter-chip pattern as `FilterComponent`, but uses a custom checklist UI (Check icons) instead of `SelectComponent`.
  State:
- `selectedOption`, `open`.

### FilterInput

File: `components/v1/FilterInput.jsx`
Props:

- `value` (string): Single-input mode value.
- `label` (string).
- `placeholder` (string): Default `"Enter value"`.
- `TriggerComponent` (React component).
- `chipState` / `leftIcon` / `selectedLabel` (any).
- `onApply` / `onCancel` (function): In single mode `onApply(value: string)`; in multi-field mode `onApply(values: object)` keyed by each field's `key`.
- `fields` (array, optional): Enables multi-field mode. Each entry `{ key, label, placeholder?, type? }` renders one labeled input (e.g. `[{key:'min',label:'Min'},{key:'max',label:'Max'}]`). Omit for the default single input.
- `values` (object, optional): Initial values for `fields` mode, keyed by field `key`.
- `defaultOpen` (boolean): Default `false`. Opens the popover on mount (e.g. right after the filter is picked from a "More filters" menu).
  State:
- `inputValue`, `fieldValues`, `open`.

### FilterValueDropdown

File: `components/v1/FilterValueDropdown.jsx`
Props:

- `values` (array): Selected values. Default `[]`.
- `defaultValuesOnOpen` (array): Default `[]`. Applied to temp selection when opening with empty `values`.
- `onChange` (function): `(nextValues: array) => void`.
- `items` (array): `{ id?, value, label }`.
- `placeholder` (string): Default `"Select"`. Inline trigger only.
- `label` (string | undefined): Filter header label when using chip trigger.
- `TriggerComponent` (React component | undefined): If set, chip + Apply footer pattern; if omitted, inline select-style trigger.
- `chipState` / `leftIcon` / `selectedLabel` (any).
- `onCancel` (function | undefined): Chip cancel.
- `hasActiveFilters` (boolean | undefined).
- `onClearAllFilters` (function | undefined): Shows “Clear filter” link when `hasActiveFilters`.
- `className` (string | undefined): Wrapper class for inline mode. Default flex-1 behavior when omitted.
- `selectionMode` ("single" | "multi"): Default `"multi"`.
- `leftIndicatorType` ("checkbox" | "radio" | …): Default `"checkbox"`. Passed to `Dropdown` as `leftIndicator`.
- `disallowDeselect` (boolean): Default `false`. Prevents clearing the last selection in single mode.
  State:
- `open`, `tempValues` (chip mode drafts until Apply).

### FormLabelComponent

File: `components/v1/FormLabelComponent.jsx`
Props:

- `label` (string).
- `description` (string | undefined).
- `required` (boolean): Default `false`.
- `size` ("default" | "small"): Default `"default"`.
- `htmlFor` (string | undefined).
- `className` (string | undefined).
- `children` (node | undefined).
- `onClick` (function | undefined).
  State: none.

### HeaderDetaills

File: `components/v1/HeaderDetaills.jsx`
Props:

- `rows` (array): **Array of rows**, each row an array of `{ label, value, valueClassName?, isEmpty? }`. Example: `rows={[[{ label: "Status", value: "Active" }]]}`., each containing items with `{ label, value, valueClassName, isEmpty }`.
  State: none.

### IconButtonComponent

File: `components/v1/IconButtonComponent.jsx`
Props:

- `icon` (React.ElementType): Required.
- `variant` ("primary" | "secondary" | "text" | "outlined" | "action" | "text-destructive" | "outlined-destructive"): Default `"primary"`.
- `size` ("sm" | "md" | "lg"): Default `"md"`.
- `disabled` (boolean): Default `false`.
- `onClick` (function | undefined).
- `className` / `iconClassName` (string | undefined).
  State: none.

### InputComponent

File: `components/v1/InputComponent.jsx`
Props:

- `type` ("text" | "number" | "textarea" | "searchComp" | other input types): Default `text`.
- `value` (string | number).
- `onChange` (function).
- `placeholder` (string): Default `"Text"`.
- `disabled` (boolean): Default `false`.
- `error` (boolean): Adds error styles.
- `message` (string | undefined): Helper or error text.
- `showClear` (boolean): Default `false`, shows clear button when value exists.
- `showCopy` (boolean): Shows copy-to-clipboard button when value exists. Still clickable when the field is `disabled`; named `Copy <label>`.
- `label` (string | undefined): Optional label above input, rendered as a `<label htmlFor>` linked to the field. Without a label, `placeholder` is used as the accessible name.
- `labelClassName` (string | undefined): Additional classes for the label.
- `mandatory` (boolean): Adds `*` to label.
- `maxLength` (number | undefined).
- `prefix` (string | node | undefined): Left prefix inside input.
- `prefixClassName` (string): Default `""`.
- `RightIcon` (React component | undefined): Icon to display on the right.
- `rightIconClassName` (string | undefined).
- `onRightIconClick` (function | undefined).
- `isLoading` (boolean): Default `false`. Disables input and shows spinner.
- `loadingText` (string): Default `"Loading..."`.
- `onFocus` (function | undefined).
- `className` (string | undefined).
- `...props`: Passed to `input`/`textarea`.
  State:
- Clipboard hook state for `showCopy` (internal `copied` flag).

### LabelComponent

File: `components/v1/LabelComponent.jsx`
Props:

- `children` (node).
- `active` (boolean): Default `false`. Active state adds indicator and colors.
- `onClick` (function | undefined): If present, renders as `button`.
- `noBottomMargin` (boolean): Default `false`.
- `className` (string | undefined).
- `...props`: Forwarded to wrapper.
  State: none.

### ModalComponent

File: `components/v1/ModalComponent.jsx`
500px wide, `radius-3xl`, `aria-modal`, close button named "Close".
Props:

- `open` (boolean): Controls visibility.
- `onClose` (function | undefined).
- `title` (string | node).
- `subtitle` (string | node | undefined).
- `children` (node | undefined): Body content.
- `primaryAction` (object | undefined): `{ label, onClick, disabled, isLoading, loadingLabel, type? }`.
- `secondaryAction` (object | undefined): Same shape as `primaryAction`.
- `thirdAction` (object | undefined): Same shape as `primaryAction`, rendered left.
- `className` (string | undefined).
- `showSeparator` (boolean): Default `true`.
- `onOpenAutoFocus` (function | undefined).
- `showBottomSeparator` (boolean): Default `false`.
- `scrollBody` (boolean): Default `false`. Makes body scrollable between header and footer.
- `bottomSection` (node | undefined): Optional content below the action footer.
  Action objects (`primaryAction` / `secondaryAction` / `thirdAction`): `{ label, onClick, disabled?, isLoading?, loadingLabel?, type? }`.
  State: none (uses internal `visible` for exit animation).

### NewBadgeComponent

File: `components/v1/NewBadgeComponent.jsx`
Props:

- `label` (node).
- `className` (string | undefined).
  State: none.

### NoData

File: `components/v1/NoData.jsx`
Props:

- `title` (string | node | undefined): Main title text. Default `"No records found"`.
- `message` (string | node | undefined): Description text. Default `"There is nothing here"`.
- `Icon` (React component | undefined): Icon to display. Default `FolderOpen` (from lucide-react).
- `buttons` (array): Default `[]`. Array of button configuration objects passed to `ButtonComponent`.
  State: none.

### Notification

File: `components/v1/Notification.jsx`
Props:

- `type` ("success" | "neutral" | "info" | "warning" | "error"): Default `"info"`.
- `variant` ("filled" | "outline"): Default `"filled"`.
- `message` (string | undefined).
- `title` (string | undefined).
- `icon` (React component | undefined).
- `onClose` (function | undefined).
- `showClose` (boolean): Default `false`.
- `className` (string | undefined).
- `autoClose` (number | undefined): Timeout in ms.
- `isVisible` (boolean): Default `true`.
- `inlineTitle` (boolean): Default `false`. Renders `title` and `message` on one line as "**Title:** message" (page banners, e.g. a live-call notice).
  State:
- `show` (boolean).

### PhoneInput (PhoneNumberInputComponent)

File: `components/v1/PhoneNumberInputComponent.jsx`
Props:

- `value` (string | undefined): Phone number in E.164 format.
- `onChange` (function): Receives string (or `""`).
- `label` (string | undefined).
- `error` (boolean).
- `message` (string | undefined).
- `className` (string | undefined).
- `...props`: Passed to `react-phone-number-input`.
  State:
- Country select popover state: `open`, `searchValue`.

### PlayerComponent

File: `components/v1/PlayerComponent.jsx`
Props (controlled/uncontrolled):

- `duration` (number): Default `300`.
- `currentTime` (number | undefined): If omitted, internal state is used.
- `isPlaying` (boolean | undefined): If omitted, internal state is used.
- `onPlayPause` (function | undefined): If omitted, toggles internal state.
- `onSpeedChange` (function | undefined).
- `onSeek` (function | undefined): Called with new time.
- `onSkipForward` / `onSkipBackward` (function | undefined).
- `onVolumeChange` (function | undefined).
- `controlsOnly` (boolean): Default `false`. Renders only the skip/play/skip cluster (no slider, volume, or speed).
- `compact` (boolean): Default `false`. Shorter box (`h-8`) with `icon-sm` buttons, to sit inline with regular buttons.
  State:
- Internal playback: `internalCurrentTime`, `internalIsPlaying`.
- Volume: `volume`, `previousVolume`, `isMuted`.
- Speed: `speed`.

### PopoverActionButton

File: `components/v1/PopoverActionButton.jsx`
Props:

- `label` (string).
- `onClick` (function).
- `icon` (React component | undefined).
- `danger` (boolean): Default `false`.
- `disabled` (boolean): Default `false`.
- `marginBottomShow` (boolean): Default `true`.
  State: none.

### PopoverComponent

File: `components/v1/PopoverComponent.jsx`
Props:

- `open` (boolean | undefined): Controlled popover.
- `onOpenChange` (function | undefined).
- `buttonType` ("text" | "primary" | "secondary" | "destructive" | "outlined" | "link"): Default `text`.
- `buttonSize` ("small" | "default" | "large"): Default `small`.
- `buttonDisabled` (boolean): Default `false`.
- `buttonIcon` (React component | undefined): Icon-only button.
- `buttonLeftIcon` / `buttonRightIcon` (React component | undefined).
- `buttonLabel` (string | node | undefined).
- `buttonClassName` (string): Default `""`.
- `renderTrigger` (function | undefined): `(triggerProps) => node`. Custom trigger via `TriggerWrapper`; overrides default button.
- `align` ("start" | "center" | "end"): Default `end`.
- `side` ("top" | "right" | "bottom" | "left"): Default `bottom`.
- `sideOffset` (number): Default `4`.
- `contentClassName` (string): Default `""`.
- `childrenClassName` (string | undefined): Wrapper class around `children`.
- `modal` (boolean): Default `true`. Radix popover modal behavior.
- `children` (node): Popover content.
- `...props`: Forwarded to `PopoverContent` (e.g. `onOpenAutoFocus`).
  State: none (controlled by Radix Popover when uncontrolled).

### RadioGroupComponent

File: `components/v1/RadioGroupComponent.jsx`
Props:

- `dataArr` (array): Each item `{ name, value, disabled? }`.
- `value` (string | number): Selected value.
- `onChange` (function): Called with selected value.
- `name` (string | undefined): Optional group label text.
- `infoIcon` (node | undefined): Shown beside `name`.
- `containerClass` (string): Default `""`.
- `radioGridClassname` (string | undefined): Layout classes for the radio list (default `flex flex-col`).
- `gridGap` (string): Default `"gap-2"`. Gap utility for the radio list; override to change spacing (e.g. `"gap-3"`). Don't also put a `gap-*` in `radioGridClassname` or the two conflict.
- `nameClassname` (string | undefined): Classes for the label row.
- `ariaLabel` (string | undefined): Accessible group name. Without it the group is labelled by `name`.
  Renders the options in a `role="radiogroup"`.
  State: none (uses internal `useId` for unique radio names).

### RangeSliderComponent

File: `components/v1/RangeSliderComponent.jsx`
Props:

- `value` (number[]): Current value, e.g. `[5]` (Radix slider).
- `onValueChange` (function): Called with the new value array.
- `name` (node | undefined): Optional label shown above the slider.
- `ariaLabel` (string | undefined): Accessible name for the thumb. Falls back to `name` when it is a string; pass it when `name` is JSX.
- `containerClass` (string): Default `""`.
- `min` (number): Default `1`.
- `max` (number): Default `25`.
- `step` (number): Default `1`.
- `disabled` (boolean): Default `false`.
- `showContainer` (boolean): Default `false`.
- `leftIcon` (node | null).
- `leftValue` (string | number | null).
- `rightValue` (string | number | null).
- `showRightValue` (boolean): Default `true`.
- `paddingClass` (string): Default `"px-4 py-2"`.
  State: none.

### ProgressBar

File: `components/v1/ProgressBar.jsx`
Props:

- `value` (number): Current value. Default `0`.
- `max` (number): Default `100`.
- `tone` ("brand" | "success" | "warning" | "danger"): Fill colour. Default `"brand"`.
- `size` ("small" | "medium"): Track height 4px / 8px. Default `"small"`.
- `label` (node | undefined): Text above the bar (Medium 12).
- `showValue` (boolean): Show the value on the right of the label row. Default `false`.
- `valueText` (string | undefined): Replaces the default `"NN%"` value text.
- `helper` (node | undefined): Helper text under the bar.
- `ariaLabel` (string | undefined): Accessible name when there is no string `label`.
- `className`, `trackClassName` (string | undefined).
  Renders `role="progressbar"` with `aria-valuenow/min/max`. Track uses `--control-track-off`.
  State: none.

### SectionHeader

File: `components/v1/SectionHeader.jsx`
Props:

- `title` (string | node).
- `description` (string | node | undefined).
- `className` (string): Default `""`.
- `type` ("left" | "center"): Default is effectively `"left"` (current code uses `type = "left" || "center"`).
- `size` ("small" | "large"): Default is effectively `"small"` (current code uses `size = "small" || "large"`).
  State: none.

### SelectCheckbox

File: `components/v1/SelectCheckbox.jsx`
Props:

- `options` (array).
- `value` (any).
- `label` (string).
- `TriggerComponent` (React component).
- `chipState` / `leftIcon` / `selectedLabel` (any).
- `onApply` / `onCancel` (function).
  State:
- `open`.

### SelectComponent

File: `components/v1/SelectComponent.jsx`
Props:

- `options` (array): Default `[]`. Array of `{ value, label, placeholder? }`.
- `value` (any).
- `onChange` (function).
- `placeholder` (string): Default `"Select"`.
- `disabled` (boolean): Default `false`.
- `error` (boolean): Default `false`.
- `message` (string | undefined).
- `className` / `dropdownClassName` (string | undefined).
- `label` (string | undefined): Labels the trigger, which is a focusable `role="combobox"` (falls back to `placeholder` as its name).
- `mandatory` (boolean): Default `false`. Adds `*`.
- `align` ("start" | "center" | "end"): Default `"start"`.
- `sideOffset` (number): Default `4`.
- `check` (boolean): Default `true`. Marks the selected item with a check on the right; pass `false` to hide it.
- `tickWithIcon` (boolean): Default `false`. With `check`, keeps an option's `icon` on the left and still shows the tick on the right for selected items.
- `searchable` (boolean): Default `false`. Adds a search box to filter options by label.
  State:
- `isOpen`, `isHovered`.

### SideBarComponent

File: `components/v1/SideBarComponent.jsx`
Props:

- `open` (boolean).
- `onOpenChange` (function).
- `headerDivider` (boolean).
- `heading` (string).
- `description` (string | undefined).
- `footer` (function | undefined): Returns React node.
- `children` (node).
  State: none.

### Stepper

File: `components/v1/Stepper.jsx`
Horizontal numbered stepper. Spreads evenly when the steps fit; switches to
fixed spacing with a horizontal scrollbar once there are many. Active step and
the connectors up to it are highlighted white.
Props:

- `steps` (Array<string | { label?: string }>): one entry per step; the string / `label` is shown under the step number.
- `activeIndex` (number): the currently selected step (0-based). Default `0`.
- `onStepChange` (function): `(index) => void`, called when a step is clicked.
- `scrollThreshold` (number): steps beyond this scroll horizontally. Default `8`.
- Renders an `<ol>`; the active step's button has `aria-current="step"` and each step is named `Step N: label`.
- `className` (string | undefined).
  State: none.

### Skeleton / SkeletonGroup

File: `components/v1/Skeleton.jsx`
`Skeleton` props:

- `shape` ("text" | "circle" | "rect"): 12px pill line / 40px circle / 120px block with `radius-lg`. Default `"text"`.
- `className` (string | undefined): Override size, e.g. `w-24`, `h-8`.
  Uses `--skeleton-base`, pulses (static with reduced motion), `aria-hidden`.

`SkeletonGroup` props:

- `label` (string): Screen-reader text. Default `"Loading…"`.
- `className` (string | undefined), `children`.
  Wrap a set of skeletons in one `SkeletonGroup` so it announces a single `role="status"`.

### StatCard

File: `components/v1/StatCard.jsx`
Props:

- `label` (node): Small grey title.
- `value` (node): Main number, large and semibold.
- `valueClassName` (string | undefined): Extra classes on the value (use `text-(--text-danger)!` for a bad value).
- `change` (`{ label, tone }` | undefined): Pill next to the value, e.g. `{ label: "+8%", tone: "neutral" }`. `tone` is `"better"` (green), `"worse"` (red) or `"neutral"` (grey). Omit to hide.
- `context` (node | undefined): Grey line under the value (e.g. "p95 3.1s · target 2s").
- `onClick` (function | undefined): Makes the card a button with hover and focus styles (e.g. click to filter).
- `disabled` (boolean): Default `false`. Dims the card and ignores clicks.
- `className` (string | undefined).
  State: none.

### StatCardGroup

File: `components/v1/StatCardGroup.jsx`
Props:

- `children` (node): `StatCard`s. Shown as one bordered strip, equal widths, split by dividers.
- `className` (string | undefined).
  State: none.

### SwitchComponent

File: `components/v1/SwitchComponent.jsx`
Props:

- `enabled` (boolean).
- `onConfirmChange` (function).
- `name` (string | undefined).
- `showEnabled` (boolean): Default `false`.
- `containerClass` / `modalClassName` (string | undefined).
- `confirmOnToggle` (boolean): Default `false`.
- `confirmConfig` (object): Includes `enable` and `disable` configurations for ModalComponent.
- `showSeparator` (boolean): Default `true`.
- `disabled` (boolean): Default `false`.
- `ariaLabel` (string | undefined): Accessible name when there's no visible `name` (falls back to `name`).
  State:
- `open`, `pendingValue`.

### TabComponent

File: `components/v1/TabComponent.jsx`
Props:

- `children` (node): Typically multiple `LabelComponent` children.
  Behavior:
- Renders a 46px tab bar (`bg-subtle`, `border-subtle` bottom line, padding 20, gap 24) with `role="tablist"`.
- Clones `LabelComponent` children with `noBottomMargin`, `role="tab"` and `aria-selected` (from `active`).
- Tabs: Medium 14, `text-secondary` → `text-primary` on hover/active, 2px `--nav-tab-indicator` underline.
  State: none.

### TagChip

File: `components/v1/TagChip.jsx`
Props:

- `label` (node).
- `onRemove` (function | undefined).
- `removable` (boolean): Default `false`.
- `className` (string | undefined).
  State: none.

### ToogleSwitch

File: `components/v1/ToogleSwitch.jsx`
Props:

- `children` (node).
- `containerclass` (string | undefined).
  State: none.

### ToogleSwitchItem

File: `components/v1/ToogleSwitchItem.jsx`
Props:

- `state` ("default" | "active"): Default `"default"`.
- `Icon` (React component | undefined).
- `label` (string | undefined): Omit for an icon-only item (tighter padding).
- `onClick` (function): Also fires on Enter / Space.
- `tooltip` (string | undefined): Hover tooltip; the accessible name of an icon-only item. e.g. trace view switch: `<ToogleSwitchItem Icon={ListTree} tooltip="Tree" />`.
  State: none.

### ToolTipComponent

File: `components/v1/ToolTipComponent.jsx`
Props:

- `children` (node): Trigger.
- `heading` (string | node | undefined).
- `content` (string | node | undefined).
- `side` ("top" | "right" | "bottom" | "left"): Default `top`.
- `className` (string | undefined).
- `contentClassName` (string | undefined).
- `...props`: Passed to Radix Tooltip.
  Notes: `TooltipContent` renders a layered Radix `Arrow` (border + fill). The same pattern is available on `Dropdown` via `showArrow` (opt-in).
  State: none.

### TriggerWrapper

File: `components/v1/TriggerWrapper.jsx`
Props:

- `renderTrigger` (function).
- `...triggerProps`: Rest.
  State: none.

### VideoPlayer

File: `components/v1/VideoPlayer.jsx`
Props:

- `src` (string).
- `className` (string | undefined).
- `onError` / `onLoadedData` / `onCanPlay` (function | undefined).
- `minHeight` (string): Default `"300px"`.
- `...props` (passed to `<video>`).
  State:
- `isPlaying`, `currentTime`, `duration`, `playbackRate`, `isFullscreen`, `hlsError`, `volume`, `isMuted`.

### toastMessage (utility)

File: `components/v1/toast.js`
Function signature:

- `toastMessage({ message, type, title, icon, className, iconClassName, descClassName, showXIcon })`
  Notes:
- `type` is one of `success | error | warning`.
- Default toast config is applied when `title` or `icon` is not provided.
  State: none (delegates to `react-toastify`).


## TableV2 (components/v2/TableV2)

One-stop TanStack-powered data table. Pass native TanStack `ColumnDef[]` + row JSON and get the full table — sticky header, styled rows, optional paginated footer.

### TableV2

File: `components/v2/TableV2/TableV2.jsx`

```jsx
import { TableV2, createSelectColumn } from "component-book";

const columns = [
  createSelectColumn(), // optional checkbox column
  { accessorKey: "name", header: "Name" },
  {
    id: "status",
    header: "Status",
    cell: ({ row }) => <Badge>{row.original.status}</Badge>,
    meta: { align: "right" },
  },
];

// Client-side pagination (default, page size 15)
<TableV2 columns={columns} data={rows} />

// No footer
<TableV2 columns={columns} data={rows} footer={false} />

// Server-controlled pagination (native TanStack options)
<TableV2
  columns={columns}
  data={pageRows}
  manualPagination
  pageCount={totalPages}
  rowCount={totalRows}
  state={{ pagination }}
  onPaginationChange={setPagination}
/>

// Full control — bring your own instance; TableV2 is renderer-only
const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });
<TableV2 table={table} />
```

Presentation props (everything else spreads into `useReactTable`):

- `columns` (ColumnDef[]), `data` (object[]): Native TanStack inputs. Ignored when `table` is passed.
- `table` (Table instance): Bring-your-own `useReactTable` instance.
- `footer` (bool, default `true`): Footer bar with pagination, page-size dropdown, and (when selection is enabled) "X of Y row(s) selected."
- `pageSizeOptions` (number[], default `[10, 15, 25, 50, 100]`).
- `isLoading` (bool) + `skeletonRows` (number, default 8): Skeleton rows while loading.
- `emptyState` (node or `{ icon, title, message }`): Zero-row state. Defaults to "No records found".
- `onRowClick` (`(row) => void`): Row click handler; adds pointer cursor.
- `renderSubComponent` (`({ row }) => node`): Detail content drawn in a full-width row under each **expanded** row (the row and its details share one divider). Expansion is plain TanStack state, passed through like any option — see "Expandable rows" below.
- `getRowProps` (`(row) => ({ className, ...attrs })`): Per-row `className` merged onto the body `<tr>`; any other key (e.g. `data-expired`) is spread onto it.
- `className` (string): Extra classes on the outer container.

Height & scrolling: by default the table is normal-flow — it grows to fit its rows and stacks cleanly with other content. To make the body scroll in limited space, give it a **bounded height from the outside** and let it fill that space (header stays pinned, footer stays fixed). No pixel prop, so it adapts to any screen:

```jsx
// Full-height column: table fills the leftover space as flex-1 and scrolls.
<div className="flex flex-col h-[calc(100vh-160px)]">
  <Filters />
  <TableV2 columns={columns} data={rows} className="flex-1 min-h-0" />
</div>

// Or a fixed/vh-height wrapper: table fills it with h-full and scrolls.
<div className="h-[60vh]">
  <TableV2 columns={columns} data={rows} className="h-full" />
</div>
```

The height lives on the consumer's wrapper/layout; the table just fills it via the `className` you pass. Omit that and the table grows to fit all rows. (The root is intentionally NOT `h-full` by default — forcing it breaks stacked tables inside grid/flex page shells.)

Column conventions:

- `meta.align`: `'left' | 'center' | 'right'` cell + header alignment.
- `meta.headerClassName` / `meta.cellClassName`: extra classes per column.
- `size`: fixed px width for that column. When EVERY column has a `size`, the table gets `min-width = total` and scrolls horizontally inside its container; otherwise it always fits the container width.

Expandable rows: pass `renderSubComponent` plus TanStack's expansion options. With server pagination, merge `expanded` into the `state` from `buildServerPaginationProps` rather than replacing it:

```jsx
const [expanded, setExpanded] = useState({});

<TableV2
  columns={columns}
  data={rows}
  getRowId={(r) => r.id}
  getRowCanExpand={() => true}
  onRowClick={(row) => setExpanded(row.getIsExpanded() ? {} : { [row.id]: true })} // one open at a time
  renderSubComponent={({ row }) => <Details item={row.original} />}
  state={{ expanded }}
  onExpandedChange={setExpanded}
/>
```

Use `row.getIsExpanded()` in a column cell for a chevron. No `getExpandedRowModel` is needed — that is for nested `subRows`, not a detail panel.

Selection: add `createSelectColumn()` to your columns and set `enableRowSelection` (plus `state.rowSelection` + `onRowSelectionChange` to control it). The footer count reads from the table instance automatically.

Sticky / pinned column: keep a column fixed while the rest scrolls sideways by styling that column via `meta` — `sticky right-0` (or `left-0`) + a SOLID background (so scrolled cells don't show through) + a z-index above the other body cells:

```jsx
{
  id: "action",
  header: "Action",
  size: 90,
  meta: {
    align: "right",
    headerClassName: "sticky right-0 z-20 bg-(--bg-canvas)",
    cellClassName: "sticky right-0 z-10 bg-(--bg-canvas) border-l border-(--border-subtle)",
  },
  cell: () => <RowActions />,
}
```

Works because TableV2's horizontal scroll is on the wrapper, so the sticky cell pins to the scroll viewport's edge. Notes: the pinned cell needs an opaque bg (the row hover tint won't show through it); if you also scroll vertically, give the header cell a higher z-index than the body cell so the corner stays correct; pin left with `sticky left-0` instead.

Column resizing: pass `enableColumnResizing`. TableV2 renders a drag handle on each column's right edge and applies the live width from `getSize()`; double-click a handle to reset. Give columns an initial `size`, and constrain the drag with `minSize` / `maxSize` per column (the width is clamped to those bounds; the built-in floor is 20px). Set `enableResizing: false` on a column to lock it, and control the sizes with `state.columnSizing` + `onColumnSizingChange` if you need to persist them. A shared default works via `defaultColumn: { minSize, maxSize }`. (`columnResizeMode` defaults to `"onChange"` for live drag; pass `"onEnd"` to resize only on release.)

TanStack re-exports from the package root: `flexRender`, `createColumnHelper`, `useReactTable`, `getCoreRowModel`, `getPaginationRowModel`, `getSortedRowModel`, `getFilteredRowModel`.

### createSelectColumn

File: `components/v2/TableV2/selectColumn.jsx`

`createSelectColumn(overrides?)` returns a standard TanStack columnDef (`id: "select"`, `size: 40`) rendering header/row checkboxes wired to TanStack's selection APIs. Pass `overrides` to change any columnDef field.

### SortHeader

File: `components/v2/TableV2/SortHeader.jsx`

Clickable header for server-side sorting. Sorted column: white label + direction arrow; others: muted label + neutral up/down icon.

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `label` | node | — | Header text |
| `sorted` | `"asc" \| "desc" \| false` | `false` | Current direction for this column |
| `onClick` | `() => void` | — | Toggle sort (the caller owns sort state) |
| `className` | string | — | Extra classes on the button |

```jsx
import { SortHeader } from "component-book";

{
  accessorKey: "duration",
  header: () => (
    <SortHeader
      label="Duration"
      sorted={sort.by === "duration" && sort.order}
      onClick={() => onSort("duration")}
    />
  ),
  meta: { align: "right" },
}
```

### Badge

File: `components/ui/badge.jsx` (also exports `badgeVariants`)

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `variant` | `default` \| `secondary` \| `info` \| `warning` \| `negative` \| `neutral` \| `outline` \| `positive` \| `white` \| `muted` \| `*Outline` \| `primaryWhiteLine` | `default` | Colour |
| `size` | `default` \| `tag` | `default` | `tag`: small uppercase type tag (SESSION, TURN, LLM) |
| `dot` | `true` \| `"after"` | — | Status dot before (or after) the label |
| `asChild` | boolean | `false` | Render through Radix Slot |

Common uses: status — Closed `neutral`, Running `positive` + `dot`, Failed `negative`; log level — Info `info`, Debug `neutral`, Warn `warning`, Error `negative`; score result — Pass `positive`, Partial `warning`, Fail `negative`; span type — `<Badge size="tag" variant="muted">LLM</Badge>` (`negative` for a failed span).

