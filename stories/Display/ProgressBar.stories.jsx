import { ProgressBar } from "component-book";

const TONES = ["brand", "success", "warning", "danger"];
const SIZES = ["small", "medium"];

export default {
  title: "Display/ProgressBar",
  component: ProgressBar,
  tags: ["autodocs"],
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    max: { control: "number" },
    tone: { control: "select", options: TONES },
    size: { control: "radio", options: SIZES },
    label: { control: "text" },
    showValue: { control: "boolean" },
    valueText: { control: "text" },
    helper: { control: "text" },
    ariaLabel: { control: "text" },
  },
  args: {
    value: 45,
    max: 100,
    tone: "brand",
    size: "small",
    showValue: false,
    ariaLabel: "Upload progress",
  },
  render: (args) => (
    <div className="w-[360px] p-4">
      <ProgressBar {...args} />
    </div>
  ),
};

export const Default = {};

export const Tones = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-[360px] flex-col gap-4 p-4">
      {TONES.map((tone, i) => (
        <ProgressBar
          key={tone}
          tone={tone}
          value={30 + i * 20}
          label={tone[0].toUpperCase() + tone.slice(1)}
          showValue
        />
      ))}
    </div>
  ),
};

export const Sizes = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-[360px] flex-col gap-4 p-4">
      {SIZES.map((size) => (
        <ProgressBar key={size} size={size} value={60} label={size} showValue />
      ))}
    </div>
  ),
};

export const WithLabelAndHelper = {
  args: {
    value: 7200,
    max: 10000,
    size: "medium",
    tone: "warning",
    label: "Monthly minutes",
    showValue: true,
    valueText: "7,200 / 10,000",
    helper: "Usage resets on the 1st of every month.",
    ariaLabel: undefined,
  },
};
