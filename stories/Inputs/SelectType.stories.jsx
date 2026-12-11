import { useState } from "react";
import { SelectType } from "component-book";

export default {
  title: "Inputs/Select Type",
  component: SelectType,
  tags: ["autodocs"],
  argTypes: { selected: { control: "boolean" }, disabled: { control: "boolean" } },
  args: { label: "Label", selected: false, disabled: false },
};

export const Default = {};
export const Selected = { args: { selected: true } };
export const Disabled = { args: { disabled: true } };

export const Group = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [picked, setPicked] = useState(["LLM"]);
    const toggle = (t) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
    return (
      <div className="flex gap-2 p-4">
        {["LLM", "STT", "TTS", "Tool"].map((t) => (
          <SelectType key={t} label={t} selected={picked.includes(t)} onChange={() => toggle(t)} />
        ))}
      </div>
    );
  },
};
