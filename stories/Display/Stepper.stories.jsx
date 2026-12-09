import { useState } from "react";
import { Stepper } from "component-book";

export default {
  title: "Display/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  argTypes: {
    activeIndex: { control: { type: "number", min: 0 } },
    scrollThreshold: { control: { type: "number", min: 1 } },
  },
  args: {
    steps: ["Details", "Voice", "Knowledge", "Review"],
    activeIndex: 1,
  },
  render: (args) => {
    const [active, setActive] = useState(args.activeIndex);
    return <Stepper {...args} activeIndex={active} onStepChange={setActive} />;
  },
};

export const Default = {};

/** More steps than `scrollThreshold`: fixed spacing with a horizontal scrollbar. */
export const ManySteps = {
  args: {
    steps: Array.from({ length: 12 }, (_, i) => `Step ${i + 1}`),
    activeIndex: 4,
  },
};
