import { useState } from "react";
import { ColumnManager } from "component-book";

const COLUMNS = [
  { id: "id", label: "Session ID", locked: true },
  { id: "started", label: "Started at" },
  { id: "agent", label: "Agent" },
  { id: "channel", label: "Channel" },
  { id: "duration", label: "Duration" },
  { id: "cost", label: "Cost" },
];

export default {
  title: "Tables/Column Manager",
  component: ColumnManager,
  tags: ["autodocs"],
  render: () => {
    const [state, setState] = useState({ visibility: { channel: false }, order: COLUMNS.map((c) => c.id) });
    return (
      <ColumnManager
        columns={COLUMNS}
        visibility={state.visibility}
        order={state.order}
        onChange={setState}
        onReset={() => setState({ visibility: {}, order: COLUMNS.map((c) => c.id) })}
      />
    );
  },
};

export const Default = {};
