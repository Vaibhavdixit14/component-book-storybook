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

**Brands:** `theme={{ brand: "videosdk" }}` (purple, rounded) or `theme={{ brand: "zeroruntime" }}` (blue, square corners; this is the Figma "0Runtime" mode, and its logo flag is `--logo-show-0runtime`). See `docs/THEMING.md` in the package.

**Disabled cursor:** `component-book/styles` gives every disabled control a not-allowed cursor: native `:disabled` elements (re-enabled for hover, since they never fire clicks), `aria-disabled="true"` and Radix `data-disabled`. No per-component `cursor-not-allowed` is needed.

**Breadcrumb root:** pass `breadcrumbRoot={{ label: orgName, href }}` to `ComponentBookProvider` and every `HeaderComponent` starts its trail with it. Pages pass only the levels between the org and the current page (the current page is the heading, never in the trail); every level ends with "/", and trails longer than 4 levels collapse the middle to "…".

```tsx
import { ButtonComponent, InputComponent, toastMessage } from "component-book";
```

**shadcn aliases:** the `components/ui` primitives read shadcn names. Each one points at a Figma token, so use the Figma name in new code.

| Alias | Figma token |
|---|---|
| `--background` | `--bg-canvas` |
| `--foreground` | `--text-primary` |
| `--card` / `--card-foreground` | `--bg-surface` / `--text-primary` |
| `--popover` / `--popover-foreground` | `--bg-surface-overlay` / `--text-primary` |
| `--primary` / `--primary-foreground` | `--brand-500` / `--text-on-brand` |
| `--secondary` / `--secondary-foreground` | `--action-secondary-bg` / `--action-secondary-fg` |
| `--muted` / `--muted-foreground` | `--bg-subtle` / `--text-tertiary` |
| `--accent` / `--accent-foreground` | `--bg-hover` / `--text-primary` |
| `--destructive` | `--action-danger-bg` |
| `--border` | `--border-default` |
| `--input` | `--field-border` |
| `--ring` | `--border-focus` |
| `--sidebar` / `--sidebar-foreground` | `--nav-bg` / `--nav-item-fg` |
| `--sidebar-primary` / `--sidebar-primary-foreground` | `--brand-500` / `--text-on-brand` |
| `--sidebar-accent` / `--sidebar-accent-foreground` | `--nav-item-hover` / `--nav-item-fg-active` |
| `--sidebar-border` / `--sidebar-ring` | `--border-subtle` / `--border-focus` |

**Radius rule:** `rounded-xs` … `rounded-3xl` read `--radius-*`, which point at the brand-aware `--shape-radius-*` (the scale on VideoSDK, 0 on 0Runtime). Use them for every surface: buttons, fields, cards, modals, tables. Use the fixed tokens only for shapes that must stay round in both brands: `rounded-full` (avatars, toggles, radios, dots, pills) and `rounded-(--radius-fixed-sm)` (square avatars, small badges). Don't use `--shape-radius-*` directly.

## Exported components (133)

ActionConfirmModal, AvatarComponent, AvatarGroup, Breadcrumb, BreadcrumbItem, BulkActionBar, ButtonComponent, CheckboxGroupCards, CheckboxGroupComponent, Chip, ColumnManager, Copy, DatePickerDemo, DeprecationNotice, Dropdown, DropdownButton, EmptyState, FilterCalendar, FilterCheckbox, FilterComponent, FilterDateRange, FilterInput, FilterRadio, FilterSelect, FilterValueDropdown, FormLabelComponent, HeaderDetaills, IconButtonComponent, InputComponent, JsonEditor, LabelComponent, Loader, ModalComponent, NewBadgeComponent, NoData, Notification, PhoneInput, PlayerComponent, PopoverActionButton, PopoverComponent, ProgressBar, ProgressCircle, RadioGroupCards, RadioGroupComponent, RangeSliderComponent, SecretField, SectionHeader, SelectCheckbox, SelectComponent, SelectType, Shortcut, SideBarComponent, SideTabs, SideTabItem, Skeleton, SkeletonGroup, SplitButton, StatCard, StatCardGroup, Stepper, SwitchComponent, TabComponent, TagChip, ToogleSwitch, ToogleSwitchItem, ToolTipComponent, TriggerWrapper, Upload, UsageMeter, VideoPlayer, toastMessage, TableV2, createSelectColumn, SortHeader, Checkbox, SidebarContext, Link, ComponentBookProvider, useComponentBook, AppSidebar, AppSidebarCreditAlert, AppSidebarItem, AppSidebarOrg, AppSidebarProductSwitch, AppSidebarProfile, AppSidebarSection, AppSidebarUpgrade, Avatar, Badge, Button, ButtonGroup, ButtonGroupSeparator, ButtonGroupText, Calendar, CalendarDayButton, CheckboxGroup, CopyButton, DatePicker, DropDownComponent, Dropzone, DropzoneContent, DropzoneEmptyState, FieldLabel, Filter, Header, HeaderComponent, HeaderDetails, Input, Modal, NewBadge, Pagination, Player, Popover, RadioList, RuntimeOrb, Select, SelectionCard, SidebarDrawer, SidebarPortalContext, Slider, TabItem, TableFooter, Tabs, TabsContent, TabsList, TabsTrigger, Toast, Toggle, ToggleSwitch, ToggleSwitchContext, ToggleSwitchItem, ToogleSwitchContext, Tooltip, theme utilities.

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

### AvatarComponent (Avatar)

Also exported as `Avatar` (Figma name); prefer it in new code.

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

### AppSidebar

File: `components/v1/AppSidebar/`
Figma "Sidebar · VideoSDK" and "Sidebar · 0Runtime": the app navigation. One component for both brands; colours and radius follow `data-brand`. Expanded 224px, collapsed 48px (icons with tooltips, dividers between sections).

```jsx
<AppSidebar
  collapsed={collapsed}
  onCollapsedChange={setCollapsed}
  logo={<Logo />}
  logoMark={<LogoMark />}
  org={(c) => <AppSidebarOrg name="ACME Inc" collapsed={c} onClick={openOrgs} />}
  products={[{ value: "rtc", label: "RTC", icon: AudioLines }, { value: "agents", label: "Agent", icon: CircleUser }]}
  product={product}
  onProductChange={setProduct}
  sections={[{ label: "Monitor", items: [{ label: "Sessions", icon: LayoutList, href: "/sessions", active: true }] }]}
  bottomItems={[{ label: "Developers", icon: SquareCode, onClick: openDev }]}
  footer={(c) => <AppSidebarProfile name="John Doe" email="john@acme.com" collapsed={c} />}
  linkComponent={NextLink}
/>
```

Props:

- `collapsed` (boolean) / `onCollapsedChange` (function): Shows the panel toggle when the callback is set.
- `logo` / `logoMark` (node): Expanded / collapsed logo.
- `org`, `footer` (node | `(collapsed) => node`): Slots; pass a function to get the layout.
- `products` (`{ value, label, icon }[]`), `product`, `onProductChange`: Product switch (`role="radiogroup"`).
- `sections` (`{ label?, items }[]`): Each item is `{ label, icon, href?, onClick?, active?, disabled?, badge? }`; active items get `aria-current="page"`.
- `bottomItems` (items): Developers / Support rows with a trailing chevron.
- `linkComponent` (component | undefined): Used for items with `href` (default `<a>`).
- `ariaLabel` (string): Default `"Main"`.

Parts (also usable on their own): `AppSidebarItem`, `AppSidebarSection`, `AppSidebarProductSwitch`, `AppSidebarOrg` (`name`, `avatar`, `onClick`, `active`, `collapsed`), `AppSidebarProfile` (`name`, `email`, `avatar`, `onClick`, `active`, `collapsed`), `AppSidebarUpgrade` (`plan`, `price`, `actionLabel`, `onAction`, `collapsed`), `AppSidebarCreditAlert` (`state` "low" | "empty", `amount`, `percent`, `actionLabel`, `onAction`, `collapsed`).

### AvatarGroup

Stacked avatars with an overflow count. Announces the total as "N participants".

- `avatars` (`{ name, src?, id? }[]`): Everyone in the group.
- `max` (number): Faces shown before "+N". Default `4`.
- `size` ("small" | "medium"): 24px or 32px avatars. Default `medium`.
- `className` (string): Extra classes on the wrapper.

### Breadcrumb

The trail above a page heading. `HeaderComponent` uses it; use it on its own when a page has no header.

- `items` (`{ label, href?, active?, disabled? }[]`): Levels from the org down to the parent page. Each ends with "/".
- `maxLevels` (number): Longer trails collapse the middle to "…". Default `4`.
- `linkComponent`: Router link to render links with (e.g. Next `Link`).

`BreadcrumbItem` is one level on its own: `label`, `href`, `active` (primary text), `disabled` (disabled text, no link).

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

### CheckboxGroupComponent (CheckboxGroup)

Also exported as `CheckboxGroup` (Figma name); prefer it in new code.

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

Tone mode (passing `tone` renders the Figma chip instead of the filter chip):

- `tone` (string): One of `CHIP_TONES` keys - `neutral`, `brand`, `info`, `success`, `warning`, `danger`, `orange`, `purple`, `magenta`, `teal`, `lime`, `amber`, `rose`.
- `label` (node).
- `dot` (boolean): Default `false`. Leading coloured dot.
- `removable` (boolean): Default `false`. Shows an X button named "Remove {label}".
- `onRemove` (function | undefined).
- `disabled` (boolean): Default `false`.
- `className` (string | undefined).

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

### Copy (CopyButton)

Also exported as `CopyButton` (Figma "Copy Button"); prefer it in new code.

File: `components/v1/Copy.jsx`
Props:

- `value` (string): Text to be copied to clipboard. Default `""`.
- `label` (string): Accessible name and tooltip text. Default `"Copy"` (e.g. `"Copy code"`, `"Copy API key"`).
- `copiedLabel` (string): Tooltip and name after copying. Default `"Copied!"`.
- `side` ("top" | "bottom"): Tooltip position. Default `"top"`.
- `disabled` (boolean): Default `false`. No tooltip, `icon-disabled`.
- `resetAfter` (number | null): ms before the Copied state clears. Default `1500`; `null` keeps it.
- `className` (string | undefined).
- `iconClassName` (string | undefined).
  Renders a 24×24 `bg-subtle` `<button>` (success tint when copied); don't nest it inside another button or link.
  State:
- `copied` (boolean): `true` for `resetAfter` ms after copying.
- `open` (boolean): Controls the tooltip visibility.

### DatePicker

File: `components/v1/DatePicker.jsx`
Figma "Date Picker": a 240×36 field that opens a `Calendar` popover. Prefer it over `DatePickerDemo` in new code.
Props:

- `type` ("single" | "range"): Default `"single"`.
- `value` (Date | `{ from?: Date, to?: Date }` | null): Selected date or range.
- `onChange` (function): `(value) => void`. Single closes the popover on pick; range closes once both ends are set.
- `placeholder` (string | undefined): Default `"Select date"` / `"Start date – End date"`.
- `error` (string | undefined): Shown under the field in `text-danger`; sets the error border and `aria-invalid`.
- `disabled` (boolean): Default `false`.
- `fromDate` / `toDate` (Date | undefined): Selectable bounds (also limit the month/year dropdowns).
- `defaultOpen` (boolean): Default `false`.
- `ariaLabel` (string | undefined).
- `className` (string | undefined).
  Shows `MMM d, yyyy` (range: `MMM d – MMM d, yyyy`). States: Default, Hover, Focus, Open, Filled, Error, Disabled.

### Calendar

File: `components/ui/calendar.jsx`
react-day-picker `DayPicker` styled to the Figma "Calendar" and "Date Range" day cell: 32px cells, today `bg-active`, hover `bg-subtle`, selected `bg-inverse`, in-range `bg-subtle`, outside-month `text-tertiary`, disabled `text-disabled`. All `DayPicker` props pass through. Also exports `CalendarDayButton`.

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

### FilterComponent (Filter)

Also exported as `Filter` (Figma name); prefer it in new code.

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

### FormLabelComponent (FieldLabel)

Also exported as `FieldLabel` (Figma name); prefer it in new code.

File: `components/v1/FormLabelComponent.jsx`
Props:

- `label` (string).
- `description` (string | undefined).
- `required` (boolean): Default `false`.
- `size` ("default" | "small"): Default `"default"`.
- `color` ("default" | "secondary"): Default `"default"`. Secondary uses `--text-secondary` for the label.
- `htmlFor` (string | undefined).
- `className` (string | undefined).
- `children` (node | undefined).
- `onClick` (function | undefined).
  State: none.

### HeaderDetaills (HeaderDetails)

Also exported as `HeaderDetails`; prefer it in new code.

File: `components/v1/HeaderDetaills.jsx`
Props:

- `rows` (array): **Array of rows**, each row an array of `{ label, value, valueClassName?, isEmpty? }`. Example: `rows={[[{ label: "Status", value: "Active" }]]}`., each containing items with `{ label, value, valueClassName, isEmpty }`.
  State: none.

### IconButtonComponent

File: `components/v1/IconButtonComponent.jsx`
Props:

- `icon` (React.ElementType): Required.
- `variant` ("primary" | "secondary" | "text" | "outlined" | "action" | "ghost-destructive" | "text-destructive" | "outlined-destructive"): Default `"primary"`. `ghost-destructive` is the Figma name for `text-destructive`.
- `size` ("sm" | "md" | "lg"): Default `"md"`.
- `disabled` (boolean): Default `false`.
- `onClick` (function | undefined).
- `className` / `iconClassName` (string | undefined).
  State: none.

### InputComponent (Input)

Also exported as `Input` (Figma name); prefer it in new code.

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

### LabelComponent (TabItem)

Also exported as `TabItem` (Figma name); prefer it in new code. Use inside `TabComponent`.

File: `components/v1/LabelComponent.jsx`
Props:

- `children` (node).
- `active` (boolean): Default `false`. Active state adds indicator and colors.
- `onClick` (function | undefined): If present, renders as `button`.
- `noBottomMargin` (boolean): Default `false`.
- `disabled` (boolean): Default `false`. `text-disabled`, not clickable.
- `className` (string | undefined).
- `...props`: Forwarded to wrapper.
  State: none.

### Loader

Indeterminate loading indicator. Button `loading` and Input `isLoading` use the same spinner.

- `type` ("spinner" | "dots"): Spinner for a page or panel, dots inside compact surfaces. Default `spinner`.
- `size` ("sm" | "md" | "lg" | class): 16 / 24 / 48px, or any size class. Default `lg`.
- `label` (string): Accessible name. Default "Loading".

For known progress use `ProgressBar`; for a known layout use `Skeleton`.

### ModalComponent (Modal)

Also exported as `Modal` (Figma name); prefer it in new code.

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

### NewBadgeComponent (NewBadge)

Also exported as `NewBadge` (Figma name); prefer it in new code.

File: `components/v1/NewBadgeComponent.jsx`
Props:

- `label` (node).
- `className` (string | undefined).
  State: none.

### EmptyState

Figma Empty State. Same `title`, `message`, `Icon` and `buttons` as `NoData`, plus:

- `type` ("no-data" | "no-results" | "error" | "first-use"): Tile colour and default icon. Default `no-data`.
- `size` ("small" | "large"): 48 / 64px tile, 16 / 18px title, small / medium buttons. Default `large`.

`NoData` renders the same layout when given `type` or `size`; without them it keeps its older look. Prefer `EmptyState` in new code.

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

### Pagination / TableFooter

`TableV2` renders these itself. Use them directly for lists that aren't a `TableV2`.

- `Pagination`: `page` (1-based), `pageCount`, `onPageChange(page)`, `disabled`. Previous / windowed page list / Next.
- `TableFooter`: `Pagination` plus `total`, `pageSize`, `pageSizeOptions`, `onPageSizeChange(size)`, optional `selectedCount` ("N of total row(s) selected"), `isLoading`, and `standalone` (full rounded border instead of joining a table's bottom edge).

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

### PlayerComponent (Player)

Also exported as `Player` (Figma name); prefer it in new code.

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

### PopoverComponent (Popover)

Also exported as `Popover` (Figma name); prefer it in new code.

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

### RadioGroupComponent (RadioList)

Also exported as `RadioList` (Figma "Radio List"); prefer it in new code.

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

### RangeSliderComponent (Slider)

Also exported as `Slider` (Figma name); prefer it in new code.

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

### ProgressCircle

Compact determinate progress for buttons, table cells and toasts.

- `value` / `max` (number): Progress. Defaults `0` / `100`.
- `size` ("small" | "medium" | "large"): 16 / 24 / 40px. Default `medium`.
- `tone` ("brand" | "success" | "warning" | "danger"): Arc colour. Default `brand`.
- `ariaLabel` (string): Accessible name. Default "Progress".

### SelectionCard

File: `components/v1/SelectionCard.jsx`
Figma "Selection Card": a 360px clickable card with an icon tile, title and description (e.g. "Buy a phone number").
Props:

- `icon` (React.ElementType | undefined): Shown in a 42px bordered tile.
- `title` (node): 18 SemiBold.
- `description` (node | undefined): 14 Regular, `text-secondary`.
- `selected` (boolean): Default `false`. `border-selected` on card and tile; sets `aria-pressed`.
- `disabled` (boolean): Default `false`.
- `onClick` (function | undefined).
- `className` (string | undefined): Override width with e.g. `w-full`.
  States: Default, Hover, Pressed, Focus, Selected, Disabled.

### SecretField

Read-only secret (API key, token) that is masked until the eye button is pressed.

- `value` (string): The secret.
- `label` (node): Field label.
- `size` ("medium" | "large"): 36 / 40px. Default `medium`.
- `showCopy` (boolean): Adds a Copy button.
- `defaultVisible` (boolean): Start unmasked.
- `disabled` (boolean)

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

### SelectType

Toggle pill for switching a small set of types inline (`aria-pressed`).

- `label` (node), `selected` (boolean), `onChange(nextSelected)`, `disabled` (boolean)
- `dotClassName` (string): Colour for the leading dot, e.g. `bg-(--status-success-icon)`.

### SelectComponent (Select)

Also exported as `Select` (Figma name); prefer it in new code.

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

### Shortcut

Keyboard key hint, e.g. `<Shortcut>⌘K</Shortcut>`. 4px corners in both brands; hover fills `bg-emphasis`.

### SideBarComponent (SidebarDrawer)

Also exported as `SidebarDrawer` (Figma name), so it isn't confused with the app navigation sidebar.

File: `components/v1/SideBarComponent.jsx`
Props:

- `size` ("default" | "wide" | undefined): Figma widths 400 / 520px. Omit to keep the older 1200px drawer.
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
Numbered or icon stepper, horizontal or vertical. Horizontal spreads evenly when
the steps fit and switches to fixed spacing with a horizontal scrollbar once there
are many. Done steps and the connectors up to the active step are highlighted white.
Props:

- `steps` (Array<string | { label?: string, description?: string, icon?: React.ElementType }>): one entry per step. `description` shows in vertical only.
- `activeIndex` (number): the currently selected step (0-based). Default `0`.
- `onStepChange` (function): `(index) => void`, called when a step is clicked.
- `orientation` ("horizontal" | "vertical"): Default `"horizontal"`.
- `type` ("number" | "icon"): Default `"number"`. `icon` shows each step's `icon` (default `BadgeCheck`).
- `scrollThreshold` (number): horizontal only; steps beyond this scroll. Default `8`.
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

### SplitButton

A main action joined to a chevron that opens more actions. Use `DropdownButton` when the button only opens a menu.

- `label` (node), `onClick`: The main action.
- `type` ("primary" | "secondary" | "outlined"): Default `primary`.
- `size` ("small" | "medium" | "large"): 24 / 32 / 40px. Default `medium`.
- `options` (`{ id?, label, icon?, color?, disabled?, onClick }[]`): Menu items.
- `menuLabel` (string): Accessible name of the chevron. Default "More actions".
- `disabled`, `align`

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

### SideTabs / SideTabItem

Vertical tabs for settings-style pages. The active item shows the brand tab indicator on its left edge.

- `SideTabs`: `items` (`{ value, label, variant?, icon?, disabled? }[]`), `value`, `onChange(value)`, `size` ("large" 28px | "medium" 24px), `ariaLabel`.
- `SideTabItem`: `label`, `active`, `variant` ("default" | "success": green check and text), `size`, `icon` (lucide component), `disabled`, `onClick`.

### SwitchComponent (Toggle)

Also exported as `Toggle` (the Figma name).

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

Figma "Tabs". Not aliased as `Tabs`, which is the shadcn primitive from `components/ui/tabs.jsx`.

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
Same as `<Chip tone="neutral" />`; prefer `Chip` in new code.
Props:

- `label` (node).
- `onRemove` (function | undefined).
- `removable` (boolean): Default `false`.
- `className` (string | undefined).
  State: none.

### ToogleSwitch (ToggleSwitch)

Also exported as `ToggleSwitch` / `ToggleSwitchItem` / `ToggleSwitchContext` (Figma name, typo fixed); prefer those in new code.

File: `components/v1/ToogleSwitch.jsx`
Props:

- `children` (node).
- `containerclass` (string | undefined).
- `fullWidth` (boolean): Stretch to the container and share the width equally between items.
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

### ToolTipComponent (Tooltip)

Also exported as `Tooltip` (Figma name); prefer it in new code.

File: `components/v1/ToolTipComponent.jsx`
Props:

- `children` (node): Trigger.
- `heading` (string | node | undefined).
- `content` (string | node | undefined).
- `side` ("top" | "right" | "bottom" | "left"): Default `top`.
- `align` ("start" | "center" | "end"): Default `center`. With `side` this gives the 8 Figma positions (Top, Top start, Top end, Bottom, Bottom start, Bottom end, Left, Right).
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

### UsageMeter

Quota or credit use: label, usage text, bar and helper.

- `label` (node): Left label, e.g. "Credits".
- `used` / `total` (number): Bar value.
- `usageText` (node): Right text. Default "used / total".
- `helper` (node): Text below the bar.
- `tone`: Overrides the automatic tone (brand, warning from 80%, danger at 100%).

### Upload

Dashed drop area built on `Dropzone`: upload icon, title, description and an optional hint.

- `title` (node): Default "Upload files".
- `description` (node): Default "Drag and drop or click to upload".
- `hint` (node): Extra line, e.g. accepted formats and sizes.
- `disabled` (boolean)
- Any `Dropzone` prop: `accept`, `maxFiles`, `maxSize`, `minSize`, `onDrop`, `onError`, `src` (shows the chosen files).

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

### Toast

The toast body `toastMessage` shows, exported for static use (docs, previews). Props: `type` ("success" | "error" | "warning"), `title`, `message`, `icon`, `showXIcon`, `closeToast`. Errors use `role="alert"`, others `role="status"`. To show a real toast, call `toastMessage`.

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
| `type` | `success` \| `info` \| `warning` \| `danger` \| `neutral` \| `brand` \| `neutral-inverse` \| `teal` \| `lime` \| `amber` \| `rose` | — | Figma colour family (`BADGE_TYPES`). When set, it replaces `variant` |
| `outline` | boolean | `false` | With `type`: quiet fill + status border |
| `rounded` | boolean | `true` | With `type`: pill, or 4px corners (`radius-fixed-sm`) in both brands |
| `variant` | `default` \| `secondary` \| `info` \| `warning` \| `negative` \| `neutral` \| `outline` \| `positive` \| `white` \| `muted` \| `*Outline` \| `primaryWhiteLine` | `default` | Colour |
| `size` | `default` \| `tag` | `default` | `tag`: small uppercase type tag (SESSION, TURN, LLM) |
| `dot` | `true` \| `"after"` | — | Status dot before (or after) the label |
| `asChild` | boolean | `false` | Render through Radix Slot |

Common uses: status — Closed `neutral`, Running `positive` + `dot`, Failed `negative`; log level — Info `info`, Debug `neutral`, Warn `warning`, Error `negative`; score result — Pass `positive`, Partial `warning`, Fail `negative`; span type — `<Badge size="tag" variant="muted">LLM</Badge>` (`negative` for a failed span).

