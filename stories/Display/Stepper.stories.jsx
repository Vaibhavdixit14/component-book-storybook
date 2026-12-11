import { useState } from "react";
import { Stepper } from "component-book";
import { icons } from "../_shared/fixtures.jsx";

export default {
  title: "Display/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  argTypes: {
    activeIndex: { control: { type: "number", min: 0 } },
    orientation: { control: "radio", options: ["horizontal", "vertical"] },
    type: { control: "radio", options: ["number", "icon"] },
    scrollThreshold: { control: { type: "number", min: 1 } },
  },
  args: {
    steps: ["Details", "Voice", "Knowledge", "Review"],
    activeIndex: 1,
    orientation: "horizontal",
    type: "number",
  },
  render: (args) => {
    const [active, setActive] = useState(args.activeIndex);
    return <Stepper {...args} activeIndex={active} onStepChange={setActive} />;
  },
};

const VERTICAL_STEPS = [
  { label: "Details", description: "Name and language" },
  { label: "Voice", description: "Pick a voice" },
  { label: "Knowledge", description: "Upload documents" },
  { label: "Review" },
];

export const Default = {};
export const Icon = { args: { type: "icon" } };
export const Vertical = { args: { orientation: "vertical", steps: VERTICAL_STEPS } };
export const VerticalIcon = { args: { orientation: "vertical", type: "icon", steps: VERTICAL_STEPS } };
export const CustomIcons = {
  args: {
    type: "icon",
    activeIndex: 2,
    steps: [
      { label: "Settings", icon: icons.Settings },
      { label: "Search", icon: icons.Search },
      { label: "Review" },
    ],
  },
};

/** More steps than `scrollThreshold`: fixed spacing with a horizontal scrollbar. */
export const ManySteps = {
  args: {
    steps: Array.from({ length: 12 }, (_, i) => `Step ${i + 1}`),
    activeIndex: 4,
  },
};
