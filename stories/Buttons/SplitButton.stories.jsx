import { SplitButton } from "component-book";
import { icons } from "../_shared/fixtures.jsx";

const OPTIONS = [
  { id: "draft", label: "Save as draft", icon: icons.Pencil, onClick: () => {} },
  { id: "download", label: "Download", icon: icons.Download, onClick: () => {} },
];

export default {
  title: "Buttons/Split Button",
  component: SplitButton,
  tags: ["autodocs"],
  argTypes: {
    type: { control: "radio", options: ["primary", "secondary", "outlined"] },
    size: { control: "radio", options: ["small", "medium", "large"] },
    disabled: { control: "boolean" },
  },
  args: { label: "Deploy", type: "primary", size: "medium", options: OPTIONS },
};

export const Default = {};

export const AllVariants = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid grid-cols-3 items-center justify-items-start gap-6 p-4">
      {["primary", "secondary", "outlined"].flatMap((type) =>
        ["small", "medium", "large"].map((size) => (
          <SplitButton key={`${type}-${size}`} label="Label" type={type} size={size} options={OPTIONS} />
        ))
      )}
    </div>
  ),
};
