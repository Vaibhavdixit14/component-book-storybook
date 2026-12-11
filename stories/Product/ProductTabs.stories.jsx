import { useState } from "react";
import { TabComponent as Tabs, TabItem } from "component-book";

const TabBar = ({ tabs, initial }) => {
  const [active, setActive] = useState(initial ?? tabs[0]);
  return (
    <Tabs>
      {tabs.map((tab) => (
        <TabItem key={tab} active={active === tab} onClick={() => setActive(tab)}>
          {tab}
        </TabItem>
      ))}
    </Tabs>
  );
};

export default {
  title: "Product/Tabs",
  parameters: { layout: "fullscreen", controls: { disable: true } },
};

/** AI Agent detail page tabs. */
export const AgentTab = {
  render: () => (
    <TabBar tabs={["Agent", "Pipeline", "Knowledge Base", "Workflows", "Telephony", "Tools", "Advanced"]} />
  ),
};

/** Telephony / Phone Numbers page tabs. */
export const PhoneNumber = {
  render: () => <TabBar tabs={["Buy Number", "My Number"]} />,
};
