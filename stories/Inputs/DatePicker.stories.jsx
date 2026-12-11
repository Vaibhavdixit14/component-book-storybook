import { useState } from "react";
import { DatePicker, Calendar } from "component-book";

const day = (d) => new Date(2026, 11, d);

export default {
  title: "Inputs/Date Picker",
  component: DatePicker,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  argTypes: {
    type: { control: "radio", options: ["single", "range"] },
    error: { control: "text" },
    disabled: { control: "boolean" },
    placeholder: { control: "text" },
  },
  args: { type: "single", ariaLabel: "Date" },
  render: ({ initial = null, ...args }) => {
    const [value, setValue] = useState(initial);
    return (
      <div className="h-[380px] p-4">
        <DatePicker {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const Single = {};
export const SingleFilled = { args: { initial: day(7) } };
export const SingleOpen = { args: { initial: day(7), defaultOpen: true } };
export const SingleError = { args: { error: "Choose a date in the future" } };
export const SingleDisabled = { args: { disabled: true } };

export const Range = { args: { type: "range" } };
export const RangeFilled = { args: { type: "range", initial: { from: day(10), to: day(16) } } };
export const RangeOpen = { args: { type: "range", initial: { from: day(10), to: day(16) }, defaultOpen: true } };
export const RangeError = { args: { type: "range", error: "Choose a date in the future" } };
export const RangeDisabled = { args: { type: "range", disabled: true } };

/** Calendar on its own: today, selected range, outside-month and disabled days. */
export const CalendarStates = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [range, setRange] = useState({ from: day(10), to: day(16) });
    return (
      <div className="w-fit rounded-xl border border-(--border-subtle) bg-(--bg-surface-raised) p-3">
        <Calendar
          mode="range"
          selected={range}
          onSelect={setRange}
          defaultMonth={day(1)}
          captionLayout="dropdown"
          disabled={{ after: day(24) }}
          className="p-0"
        />
      </div>
    );
  },
};
