import { useState } from "react";
import { Upload } from "component-book";

export default {
  title: "Inputs/Upload",
  component: Upload,
  tags: ["autodocs"],
  argTypes: { disabled: { control: "boolean" } },
  args: { hint: "Accepts CSV between 1.00KB and 10.00MB", disabled: false },
  decorators: [(Story) => <div className="w-96"><Story /></div>],
};

export const Default = {
  render: (args) => {
    const [files, setFiles] = useState();
    return <Upload {...args} src={files} onDrop={setFiles} accept={{ "text/csv": [".csv"] }} />;
  },
};
export const Disabled = { args: { disabled: true } };
