import { Button } from "component-book";
import { icons } from "../_shared/fixtures.jsx";

// Icon-only buttons are the same `Button` with an `icon-*` size and an icon
// element as children (the old standalone IconButtonComponent was removed).
const VARIANTS = [
  "primary",
  "secondary",
  "text",
  "outlined",
  "action",
  "ghost-destructive",
  "outlined-destructive",
];
const SIZES = ["icon-sm", "icon", "icon-lg"];

const Settings = icons.Settings;

export default {
  title: "Buttons/Button (icon)",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: VARIANTS },
    size: { control: "select", options: SIZES },
    disabled: { control: "boolean" },
    onClick: { action: "clicked" },
  },
  args: { variant: "primary", size: "icon", disabled: false },
  render: (args) => (
    <Button {...args}>
      <Settings />
    </Button>
  ),
};

export const Default = {};
export const Disabled = { args: { disabled: true } };

export const AllVariants = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6 p-4">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <span className="text-(length:--font-size-sm)/(--font-line-height-sm) uppercase tracking-wide text-(--text-tertiary)">{variant}</span>
          <div className="flex items-center gap-3">
            {SIZES.map((size) => (
              <Button key={size} variant={variant} size={size}>
                <Settings />
              </Button>
            ))}
            <Button variant={variant} size="icon" disabled>
              <Settings />
            </Button>
          </div>
        </div>
      ))}
    </div>
  ),
};
