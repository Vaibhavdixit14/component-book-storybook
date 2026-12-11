import { Shortcut } from "component-book";

export default {
  title: "Display/Shortcut",
  component: Shortcut,
  tags: ["autodocs"],
  argTypes: { children: { control: "text" } },
  args: { children: "⌘C" },
};

export const Default = {};
export const Keys = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-2 p-4">
      {["⌘C", "⌘K", "Esc", "Ctrl+K", "↵"].map((k) => (
        <Shortcut key={k}>{k}</Shortcut>
      ))}
    </div>
  ),
};
