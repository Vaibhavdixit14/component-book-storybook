import { StatCard, StatCardGroup } from "component-book";

export default {
  title: "Display/Stat Card",
  component: StatCard,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  argTypes: {
    label: { control: "text" },
    value: { control: "text" },
    context: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Total sessions",
    value: "1,204",
    context: "last 7 days",
  },
};

export const Default = {};

export const WithChange = {
  args: { change: { label: "+8%", tone: "better" } },
};

export const Clickable = {
  args: { onClick: () => {} },
};

/** `StatCardGroup`: one bordered strip, equal widths, split by dividers. */
export const Group = {
  render: () => (
    <StatCardGroup>
      <StatCard label="Total sessions" value="5" context="all time" />
      <StatCard label="Failed" value="0" context="0% failure rate" />
      <StatCard label="Avg latency" value="1.2s" change={{ label: "-12%", tone: "better" }} context="p95 3.1s" />
      <StatCard label="Avg duration" value="2m 13s" change={{ label: "+4%", tone: "worse" }} context="longest 9m 18s" />
      <StatCard label="Total cost" value="$0.00" context="$0.00 per session" />
    </StatCardGroup>
  ),
};
