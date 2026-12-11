import { SecretField } from "component-book";

export default {
  title: "Inputs/Secret Field",
  component: SecretField,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "radio", options: ["medium", "large"] },
    disabled: { control: "boolean" },
    showCopy: { control: "boolean" },
    defaultVisible: { control: "boolean" },
  },
  args: { label: "API key", value: "sk_live_7f3a9c2e1b8d4f60", size: "medium" },
  decorators: [(Story) => <div className="w-[400px]"><Story /></div>],
};

export const Hidden = {};
export const Visible = { args: { defaultVisible: true } };
export const Large = { args: { size: "large" } };
export const WithCopy = { args: { showCopy: true } };
export const Disabled = { args: { disabled: true } };
