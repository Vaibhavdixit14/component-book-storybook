import { Tooltip, Button } from "component-book";

// Figma Position -> [side, align].
const POSITIONS = [
  ["Top", "top", "center"],
  ["Top start", "top", "start"],
  ["Top end", "top", "end"],
  ["Bottom", "bottom", "center"],
  ["Bottom start", "bottom", "start"],
  ["Bottom end", "bottom", "end"],
  ["Left", "left", "center"],
  ["Right", "right", "center"],
];

export default {
  title: "Display/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  argTypes: {
    heading: { control: "text" },
    content: { control: "text" },
    side: { control: "select", options: ["top", "right", "bottom", "left"] },
    align: { control: "select", options: ["start", "center", "end"] },
  },
  args: {
    heading: "Keyboard shortcut",
    content: "Press ⌘K to open the command palette.",
    side: "top",
    align: "center",
  },
  // TooltipTrigger uses asChild, so Button works directly as the trigger.
  render: (args) => (
    <div className="p-16">
      <Tooltip {...args}>
        <Button variant="outlined">Hover me</Button>
      </Tooltip>
    </div>
  ),
};

export const Default = {};

const position = (side, align) => ({ args: { side, align } });
export const Top = position("top", "center");
export const TopStart = position("top", "start");
export const TopEnd = position("top", "end");
export const Bottom = position("bottom", "center");
export const BottomStart = position("bottom", "start");
export const BottomEnd = position("bottom", "end");
export const Left = position("left", "center");
export const Right = position("right", "center");

/** All 8 Figma positions, open at once. */
export const AllPositions = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid grid-cols-4 gap-x-40 gap-y-32 px-40 py-24">
      {POSITIONS.map(([label, side, align]) => (
        <Tooltip key={label} open side={side} align={align} content={label}>
          <Button variant="outlined">{label}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};
