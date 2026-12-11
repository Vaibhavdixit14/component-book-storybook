import { useState } from "react";
import { SidebarDrawer, Button } from "component-book";

export default {
  title: "Overlays/Sidebar Drawer",
  component: SidebarDrawer,
  tags: ["autodocs"],
  argTypes: {
    heading: { control: "text" },
    description: { control: "text" },
    headerDivider: { control: "boolean" },
    size: { control: "radio", options: ["default", "wide"] },
  },
  args: {
    heading: "Edit number",
    description: "Update the configuration for this phone number.",
    headerDivider: true,
    size: "default",
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="p-4">
        <Button onClick={() => setOpen(true)}>Open sidebar</Button>
        <SidebarDrawer
          {...args}
          open={open}
          onOpenChange={setOpen}
          footer={() => (
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={() => setOpen(false)}>Save</Button>
            </div>
          )}
        >
          <p className="text-(length:--font-size-base)/(--font-line-height-base) text-(--text-secondary)">Sidebar body content goes here.</p>
        </SidebarDrawer>
      </div>
    );
  },
};

export const Default = {};
export const Wide = { args: { size: "wide" } };
