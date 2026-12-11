import { CopyButton } from "component-book";

// The iframe may not grant clipboard access, so stub it for the demo.
const withClipboard = (Story) => {
  if (typeof navigator !== "undefined") {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: () => Promise.resolve() },
    });
  }
  return <Story />;
};

const clickButton = async ({ canvasElement }) => {
  canvasElement.querySelector("button")?.click();
};

export default {
  title: "Buttons/Copy Button",
  component: CopyButton,
  tags: ["autodocs"],
  decorators: [withClipboard],
  argTypes: {
    value: { control: "text" },
    label: { control: "text" },
    side: { control: "radio", options: ["top", "bottom"] },
    disabled: { control: "boolean" },
  },
  args: { value: "sk_live_3f9a8b7c6d5e4f3a2b1c", label: "Click to copy", side: "top" },
  render: (args) => (
    <div className="flex items-center gap-2 px-3 py-16 font-mono text-(length:--font-size-base)/(--font-line-height-base) text-(--text-secondary)">
      <span>{args.value}</span>
      <CopyButton {...args} />
    </div>
  ),
};

export const Default = {};
export const Disabled = { args: { disabled: true } };
export const CopiedTop = { args: { resetAfter: null }, play: clickButton };
export const CopiedBottom = { args: { resetAfter: null, side: "bottom" }, play: clickButton };
