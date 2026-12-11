import { useState } from "react";
import { SideTabs, SideTabItem } from "component-book";

const ITEMS = [
  { value: "general", label: "General", variant: "success" },
  { value: "voice", label: "Voice" },
  { value: "tools", label: "Tools" },
  { value: "deploy", label: "Deploy", disabled: true },
];

export default {
  title: "Inputs/Side Tabs",
  component: SideTabs,
  tags: ["autodocs"],
  argTypes: { size: { control: "radio", options: ["large", "medium"] } },
  args: { size: "large" },
};

export const Default = {
  render: (args) => {
    const [value, setValue] = useState("voice");
    return <SideTabs {...args} className="w-48" items={ITEMS} value={value} onChange={setValue} ariaLabel="Agent settings" />;
  },
};

export const ItemStates = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid w-96 grid-cols-2 gap-2 p-4" role="tablist">
      <SideTabItem label="Default" />
      <SideTabItem label="Success" variant="success" />
      <SideTabItem label="Active" active />
      <SideTabItem label="Active" variant="success" active />
      <SideTabItem label="Disabled" disabled />
      <SideTabItem label="Medium" size="medium" />
    </div>
  ),
};
