import { useMemo, useState } from "react";
import { TableV2, createSelectColumn, SortHeader } from "component-book";

const REGIONS = ["us-east", "ap-south", "eu-central"];
const STATUSES = ["Active", "Queued", "Failed"];

const rows = Array.from({ length: 32 }, (_, i) => ({
  id: `sess_${String(i + 1).padStart(3, "0")}`,
  name: `session-${String(i + 1).padStart(2, "0")}`,
  status: STATUSES[i % 3],
  region: REGIONS[i % 3],
  duration: 20 + ((i * 37) % 600),
}));

function useColumns({ select = false } = {}) {
  const [sort, setSort] = useState({ id: "duration", dir: "desc" });
  const toggle = (id) =>
    setSort((s) => ({ id, dir: s.id === id && s.dir === "desc" ? "asc" : "desc" }));

  const columns = useMemo(
    () => [
      ...(select ? [createSelectColumn()] : []),
      { accessorKey: "name", header: "Name" },
      { accessorKey: "status", header: "Status" },
      { accessorKey: "region", header: "Region" },
      {
        accessorKey: "duration",
        header: () => (
          <SortHeader
            label="Duration"
            sorted={sort.id === "duration" ? sort.dir : false}
            onClick={() => toggle("duration")}
          />
        ),
        cell: ({ getValue }) => `${getValue()}s`,
        meta: { align: "right" },
      },
    ],
    [select, sort]
  );

  const data = useMemo(
    () =>
      [...rows].sort((a, b) =>
        sort.dir === "asc" ? a[sort.id] - b[sort.id] : b[sort.id] - a[sort.id]
      ),
    [sort]
  );

  return { columns, data };
}

export default {
  title: "Tables/TableV2",
  component: TableV2,
  parameters: { layout: "fullscreen", controls: { disable: true } },
  tags: ["autodocs"],
  decorators: [(Story) => <div className="p-4"><Story /></div>],
};

/** Client-side pagination with a sortable column. */
export const Default = {
  render: () => {
    const { columns, data } = useColumns();
    return <TableV2 columns={columns} data={data} />;
  },
};

/** Row selection: checkbox column + "X of Y row(s) selected" in the footer. */
export const WithSelection = {
  render: () => {
    const { columns, data } = useColumns({ select: true });
    const [rowSelection, setRowSelection] = useState({});
    return (
      <TableV2
        columns={columns}
        data={data}
        getRowId={(r) => r.id}
        enableRowSelection
        state={{ rowSelection }}
        onRowSelectionChange={setRowSelection}
      />
    );
  },
};

/** Few rows: the table only takes the height its rows need. */
export const FewRows = {
  render: () => {
    const { columns, data } = useColumns();
    return <TableV2 columns={columns} data={data.slice(0, 4)} footer={false} />;
  },
};

export const Loading = {
  render: () => {
    const { columns } = useColumns();
    return <TableV2 columns={columns} data={[]} isLoading skeletonRows={5} footer={false} />;
  },
};

export const Empty = {
  render: () => {
    const { columns } = useColumns();
    return (
      <div className="h-80">
        <TableV2
          columns={columns}
          data={[]}
          footer={false}
          className="h-full"
          emptyState={{ title: "No sessions yet", message: "Sessions show up here once your agent takes a call." }}
        />
      </div>
    );
  },
};
