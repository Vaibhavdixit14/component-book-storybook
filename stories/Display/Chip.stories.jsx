import { Chip, CHIP_TONES } from "component-book";

const TONES = Object.keys(CHIP_TONES);

export default {
  title: "Display/Chip",
  component: Chip,
  tags: ["autodocs"],
  argTypes: {
    tone: { control: "select", options: TONES },
    label: { control: "text" },
    dot: { control: "boolean" },
    removable: { control: "boolean" },
    disabled: { control: "boolean" },
    onRemove: { action: "removed" },
  },
  args: { tone: "neutral", label: "Label", dot: false, removable: true, disabled: false },
};

export const Default = {};
export const WithDot = { args: { tone: "success", dot: true } };
export const Disabled = { args: { disabled: true } };

export const AllTones = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid grid-cols-[auto_repeat(3,auto)] items-center gap-x-6 gap-y-3 p-4 text-xs text-(--text-tertiary)">
      <span />
      <span>Default</span>
      <span>With dot</span>
      <span>Disabled</span>
      {TONES.map((tone) => (
        <div key={tone} className="contents">
          <span>{tone}</span>
          <Chip tone={tone} label="Label" removable onRemove={() => {}} />
          <Chip tone={tone} label="Label" dot removable onRemove={() => {}} />
          <Chip tone={tone} label="Label" disabled removable />
        </div>
      ))}
    </div>
  ),
};
