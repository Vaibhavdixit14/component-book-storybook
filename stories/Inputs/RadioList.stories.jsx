import { useState } from "react";
import { RadioList } from "component-book";

const OPTIONS = [
  { value: "low", name: "Low", description: "360p, lowest bandwidth" },
  { value: "medium", name: "Medium", description: "720p" },
  { value: "high", name: "High", description: "1080p" },
];

export default {
  title: "Inputs/Radio List",
  component: RadioList,
  tags: ["autodocs"],
  argTypes: { name: { control: "text" } },
  args: { name: "Quality", dataArr: OPTIONS, selected: "low" },
  render: ({ selected, ...args }) => {
    const [value, setValue] = useState(selected);
    return (
      <div className="w-[320px] p-4">
        <RadioList {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const SelectedNone = { args: { selected: null } };
export const Selected1 = { args: { selected: "low" } };
export const Selected2 = { args: { selected: "medium" } };
export const Selected3 = { args: { selected: "high" } };
export const WithDisabled = {
  args: {
    selected: "medium",
    dataArr: [...OPTIONS.slice(0, 2), { ...OPTIONS[2], disabled: true }],
  },
};
