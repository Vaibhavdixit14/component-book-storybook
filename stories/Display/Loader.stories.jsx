import { Loader, Button, InputComponent } from "component-book";

export default {
  title: "Display/Loader",
  component: Loader,
  tags: ["autodocs"],
  argTypes: {
    type: { control: "radio", options: ["spinner", "dots"] },
    size: { control: "radio", options: ["sm", "md", "lg"] },
  },
  args: { type: "spinner", size: "lg" },
};

export const Spinner = {};
export const Dots = { args: { type: "dots" } };

export const InButtonAndInput = {
  name: "In Button and Input",
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-80 flex-col gap-4 p-4">
      <Button loading>Save</Button>
      <InputComponent value="" onChange={() => {}} isLoading placeholder="Search" />
    </div>
  ),
};
