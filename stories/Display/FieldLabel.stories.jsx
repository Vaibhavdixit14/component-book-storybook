import { FieldLabel } from "component-book";

export default {
  title: "Display/Field Label",
  component: FieldLabel,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    required: { control: "boolean" },
    size: { control: "radio", options: ["default", "small"] },
    color: { control: "radio", options: ["default", "secondary"] },
  },
  args: {
    label: "Display name",
    description: "Shown to participants in the meeting.",
    required: true,
    size: "default",
    color: "default",
  },
  render: (args) => (
    <div className="w-[360px] p-4">
      <FieldLabel {...args} />
    </div>
  ),
};

export const Default = {};
export const Optional = { args: { required: false } };
export const Small = { args: { size: "small" } };
export const Secondary = { args: { color: "secondary" } };
export const SecondarySmall = { args: { color: "secondary", size: "small" } };
