import { useState } from "react";
import { BulkActionBar, Button } from "component-book";
import { Copy, Download } from "lucide-react";

export default {
  title: "Tables/Bulk Action Bar",
  component: BulkActionBar,
  tags: ["autodocs"],
  argTypes: {
    count: { control: { type: "number", min: 0 } },
    totalMatching: { control: { type: "number", min: 0 } },
    allMatching: { control: "boolean" },
  },
  args: { count: 3, totalMatching: 120, allMatching: false },
  render: (args) => {
    const [all, setAll] = useState(args.allMatching);
    return (
      <BulkActionBar
        {...args}
        allMatching={all}
        onSelectAllMatching={() => setAll(true)}
        onClear={() => setAll(false)}
      >
        <Button variant="outlined" size="small">
          <Copy /> Copy IDs
        </Button>
        <Button variant="outlined" size="small">
          <Download /> Export
        </Button>
      </BulkActionBar>
    );
  },
};

export const Default = {};

export const AllMatching = { args: { allMatching: true } };
