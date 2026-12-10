import { HeaderComponent, Button, NewBadgeComponent, ComponentBookProvider, DEFAULT_BRAND } from "component-book";

export default {
  title: "Display/HeaderComponent",
  component: HeaderComponent,
  tags: ["autodocs"],
  argTypes: {
    heading: { control: "text" },
    showBackButton: { control: "boolean" },
    showBreadcrumbs: { control: "boolean" },
    subHeader: { control: "text" },
    breadcrumbs: { control: "object" },
  },
  args: {
    heading: "Phone numbers",
    showBackButton: false,
    showBreadcrumbs: true,
    subHeader: "Manage the numbers connected to your workspace.",
    breadcrumbs: [{ label: "Telephony", href: "#" }],
  },
  render: (args) => (
    <div className="w-[760px]">
      <HeaderComponent
        {...args}
        rightContent={
          <div className="flex items-center gap-2">
            <NewBadgeComponent label="Beta" />
            <Button variant="primary">Buy number</Button>
          </div>
        }
      />
    </div>
  ),
};

export const Default = {};
export const WithBackButton = { args: { showBackButton: true } };
export const NoBreadcrumbs = { args: { showBreadcrumbs: false } };

export const WithOrgRoot = {
  decorators: [
    (Story, context) => (
      <ComponentBookProvider
        theme={{ brand: context.globals.brand ?? DEFAULT_BRAND }}
        breadcrumbRoot={{ label: "Acme Inc", href: "#" }}
      >
        <Story />
      </ComponentBookProvider>
    ),
  ],
};

export const CollapsedTrail = {
  ...WithOrgRoot,
  args: {
    heading: "Call details",
    breadcrumbs: [
      { label: "Telephony", href: "#" },
      { label: "Phone numbers", href: "#" },
      { label: "+1 415 555 0100", href: "#" },
      { label: "Calls", href: "#" },
    ],
  },
};
