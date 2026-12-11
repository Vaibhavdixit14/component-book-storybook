import { UsageMeter } from "component-book";

export default {
  title: "Display/Usage Meter",
  component: UsageMeter,
  tags: ["autodocs"],
  args: {
    label: "Credits",
    used: 5,
    total: 10,
    usageText: "5.00 / 10 credits",
    helper: "Resets on Jan 1 · Upgrade for more",
  },
  decorators: [(Story) => <div className="w-60"><Story /></div>],
};

export const Default = {};
export const NearlyUsed = { args: { used: 8.5, usageText: "8.50 / 10 credits" } };
export const UsedUp = { args: { used: 10, usageText: "10.00 / 10 credits" } };
