import { ProgressCircle } from "component-book";

export default {
  title: "Display/Progress Circle",
  component: ProgressCircle,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "radio", options: ["small", "medium", "large"] },
    tone: { control: "radio", options: ["brand", "success", "warning", "danger"] },
    value: { control: { type: "range", min: 0, max: 100 } },
  },
  args: { value: 50, size: "medium", tone: "brand" },
};

export const Default = {};

export const AllVariants = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid grid-cols-4 items-center justify-items-center gap-8 p-4">
      {["small", "medium", "large"].flatMap((size) =>
        [25, 50, 75, 100].map((value) => <ProgressCircle key={`${size}-${value}`} size={size} value={value} />)
      )}
    </div>
  ),
};
