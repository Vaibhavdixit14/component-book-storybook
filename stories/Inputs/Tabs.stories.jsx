import { useState } from "react";
import { TabComponent as Tabs, TabItem } from "component-book";

export default {
  title: "Inputs/Tabs",
  component: Tabs,
  subcomponents: { TabItem },
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
};

export const Default = {
  render: () => {
    const tabs = ["Overview", "Usage", "Settings"];
    const [active, setActive] = useState("Overview");
    return (
      <div className="p-4">
        <Tabs>
          {tabs.map((tab) => (
            <TabItem key={tab} active={active === tab} onClick={() => setActive(tab)}>
              {tab}
            </TabItem>
          ))}
        </Tabs>
      </div>
    );
  },
};

export const WithDisabled = {
  render: () => {
    const [active, setActive] = useState("Overview");
    return (
      <div className="p-4">
        <Tabs>
          <TabItem active={active === "Overview"} onClick={() => setActive("Overview")}>Overview</TabItem>
          <TabItem active={active === "Usage"} onClick={() => setActive("Usage")}>Usage</TabItem>
          <TabItem disabled onClick={() => setActive("Billing")}>Billing</TabItem>
        </Tabs>
      </div>
    );
  },
};

export const ItemStates = {
  render: () => (
    <div className="flex items-end gap-8 p-4">
      <TabItem onClick={() => {}}>Default</TabItem>
      <TabItem active onClick={() => {}}>Active</TabItem>
      <TabItem disabled onClick={() => {}}>Disabled</TabItem>
      <TabItem badge badgeText="New" onClick={() => {}}>With badge</TabItem>
    </div>
  ),
};
