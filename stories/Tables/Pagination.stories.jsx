import { useState } from "react";
import { Pagination, TableFooter } from "component-book";

export default {
  title: "Tables/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  args: { page: 1, pageCount: 12 },
};

export const Default = {
  render: (args) => {
    const [page, setPage] = useState(args.page);
    return <Pagination {...args} page={page} onPageChange={setPage} />;
  },
};

export const FewPages = { ...Default, args: { page: 2, pageCount: 4 } };

const Footer = ({ standalone, selectedCount }) => {
  const [page, setPage] = useState(3);
  const [pageSize, setPageSize] = useState(10);
  return (
    <div className="w-[960px]">
      <TableFooter
        standalone={standalone}
        page={page}
        pageCount={Math.ceil(240 / pageSize)}
        onPageChange={setPage}
        pageSize={pageSize}
        pageSizeOptions={[10, 20, 50]}
        onPageSizeChange={setPageSize}
        total={240}
        selectedCount={selectedCount}
      />
    </div>
  );
};

export const FooterInTable = { name: "Footer · In table", parameters: { controls: { disable: true } }, render: () => <Footer /> };
export const FooterStandalone = { name: "Footer · Standalone", parameters: { controls: { disable: true } }, render: () => <Footer standalone /> };
export const FooterWithSelection = { name: "Footer · With selection", parameters: { controls: { disable: true } }, render: () => <Footer selectedCount={3} /> };
