import { useState } from "react";
import { Toggle } from "component-book";

export default {
  title: "Inputs/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  argTypes: {
    name: { control: "text" },
    showEnabled: { control: "boolean" },
    showSeparator: { control: "boolean" },
  },
  args: { name: "Enable recording", showEnabled: true },
  render: (args) => {
    const [enabled, setEnabled] = useState(false);
    return (
      <div className="w-[320px] p-4">
        <Toggle {...args} enabled={enabled} onConfirmChange={setEnabled} />
      </div>
    );
  },
};

export const Default = {};
export const NoLabel = { args: { name: undefined, showEnabled: false } };

export const States = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [a, setA] = useState(true);
    const [b, setB] = useState(false);
    return (
      <div className="flex flex-col gap-4 p-4">
        <Toggle name="On" enabled={a} onConfirmChange={setA} showEnabled />
        <Toggle name="Off" enabled={b} onConfirmChange={setB} showEnabled />
      </div>
    );
  },
};
