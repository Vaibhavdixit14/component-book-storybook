import { Checkbox } from "component-book";

export default {
  title: "Inputs/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  argTypes: {
    checked: { control: "select", options: [false, true, "indeterminate"] },
    disabled: { control: "boolean" },
  },
  args: { checked: false, disabled: false },
};

export const Off = {};
export const On = { args: { checked: true } };
export const Indeterminate = { args: { checked: "indeterminate" } };
export const Disabled = { args: { disabled: true, checked: true } };

export const WithLabel = {
  render: (args) => (
    <label className="flex items-center gap-2 text-sm text-(--text-primary)">
      <Checkbox {...args} />
      Remember me
    </label>
  ),
};

export const AllStates = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid grid-cols-2 gap-4 p-4">
      {[false, true, "indeterminate"].flatMap((checked) =>
        [false, true].map((disabled) => (
          <label key={`${checked}-${disabled}`} className="flex items-center gap-2 text-sm text-(--text-primary)">
            <Checkbox checked={checked} disabled={disabled} />
            {String(checked)}{disabled ? " · disabled" : ""}
          </label>
        ))
      )}
    </div>
  ),
};
