import { Badge, BADGE_TYPES } from "component-book";

const TYPES = Object.keys(BADGE_TYPES);

export default {
  title: "Display/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    type: { control: "select", options: TYPES },
    outline: { control: "boolean" },
    rounded: { control: "boolean" },
    dot: { control: "boolean" },
    children: { control: "text" },
  },
  args: { type: "success", outline: false, rounded: true, dot: false, children: "Label" },
};

export const Default = {};
export const Outline = { args: { outline: true } };
export const Square = { args: { rounded: false } };
export const WithDot = { args: { dot: true } };

export const AllTypes = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid grid-cols-[auto_repeat(4,auto)] items-center gap-x-6 gap-y-3 p-4 text-(--text-tertiary) text-xs">
      <span />
      <span>Filled</span>
      <span>Outline</span>
      <span>Filled · Square</span>
      <span>Outline · Square</span>
      {TYPES.map((type) => (
        <div key={type} className="contents">
          <span>{type}</span>
          <Badge type={type}>Label</Badge>
          <Badge type={type} outline>Label</Badge>
          <Badge type={type} rounded={false}>Label</Badge>
          <Badge type={type} outline rounded={false}>Label</Badge>
        </div>
      ))}
    </div>
  ),
};
