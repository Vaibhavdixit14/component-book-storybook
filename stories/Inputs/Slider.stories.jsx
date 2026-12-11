import { useState } from "react";
import { Slider } from "component-book";

export default {
  title: "Inputs/Slider",
  component: Slider,
  tags: ["autodocs"],
  argTypes: {
    name: { control: "text" },
    min: { control: "number" },
    max: { control: "number" },
    showContainer: { control: "boolean" },
    showRightValue: { control: "boolean" },
    disabled: { control: "boolean" },
    ariaLabel: { control: "text" },
  },
  args: { name: "Participants", ariaLabel: "Participants", min: 1, max: 25, showContainer: true },
  render: (args) => {
    const [value, setValue] = useState(8);
    return (
      <div className="w-[360px] p-4">
        <Slider {...args} value={value} onValueChange={setValue} rightValue={value} />
      </div>
    );
  },
};

export const Default = {};
export const NoContainer = { args: { showContainer: false } };
export const Disabled = { args: { disabled: true } };
