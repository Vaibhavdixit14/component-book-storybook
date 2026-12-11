import { Breadcrumb, BreadcrumbItem } from "component-book";

export default {
  title: "Display/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
  argTypes: { maxLevels: { control: { type: "number", min: 3, max: 7 } } },
  args: {
    items: [
      { label: "ACME Inc", href: "#" },
      { label: "Sessions", href: "#" },
    ],
    maxLevels: 4,
  },
};

export const Default = {};
export const TopLevel = { args: { items: [{ label: "ACME Inc", href: "#" }] } };
export const Collapsed = {
  args: {
    items: ["ACME Inc", "Agents", "Support bot", "Deployments", "v12"].map((label) => ({ label, href: "#" })),
  },
};

export const ItemStates = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-6 p-4 text-sm font-medium">
      <BreadcrumbItem label="Default" href="#" />
      <BreadcrumbItem label="Active" href="#" active />
      <BreadcrumbItem label="Disabled" href="#" disabled />
      <BreadcrumbItem label="No link" />
    </div>
  ),
};
