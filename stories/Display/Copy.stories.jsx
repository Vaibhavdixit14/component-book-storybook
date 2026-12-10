import { Copy } from "component-book";

export default {
  title: "Display/Copy",
  component: Copy,
  tags: ["autodocs"],
  argTypes: { value: { control: "text" }, label: { control: "text" } },
  args: { value: "sk_live_3f9a8b7c6d5e4f3a2b1c", label: "Copy API key" },
  render: (args) => (
    <div className="flex items-center gap-2 rounded-md bg-(--bg-hover) px-3 py-2 font-mono text-(length:--font-size-base)/(--font-line-height-base) text-(--text-secondary)">
      <span>{args.value}</span>
      <Copy {...args} />
    </div>
  ),
};

export const Default = {};
