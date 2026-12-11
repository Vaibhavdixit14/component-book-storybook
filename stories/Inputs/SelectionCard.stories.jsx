import { useState } from "react";
import { SelectionCard } from "component-book";
import { icons } from "../_shared/fixtures.jsx";

export default {
  title: "Inputs/Selection Card",
  component: SelectionCard,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
    onClick: { action: "clicked" },
  },
  args: {
    icon: icons.Phone,
    title: "Buy a phone number",
    description: "Choose a new number from our supported providers and activate it in minutes.",
    selected: false,
    disabled: false,
  },
};

export const Default = {};
export const Selected = { args: { selected: true } };
export const Disabled = { args: { disabled: true } };

/** Two cards acting as a single choice. Hover / press a card for those states. */
export const Choice = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [value, setValue] = useState("buy");
    return (
      <div className="flex gap-4">
        <SelectionCard
          icon={icons.Phone}
          title="Buy a phone number"
          description="Choose a new number from our supported providers."
          selected={value === "buy"}
          onClick={() => setValue("buy")}
        />
        <SelectionCard
          icon={icons.Download}
          title="Import a number"
          description="Bring a number you already own via SIP trunk."
          selected={value === "import"}
          onClick={() => setValue("import")}
        />
      </div>
    );
  },
};
