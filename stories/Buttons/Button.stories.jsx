import { Button } from "component-book";

// Figma Type -> Button `variant`.
const TYPES = [
  ["Primary", "primary"],
  ["Destructive", "destructive"],
  ["Secondary", "secondary"],
  ["Outlined", "outlined"],
  ["Destructive outlined", "outlined-destructive"],
  ["Link", "link"],
  ["Ghost", "text"],
];
// Figma Size -> Button `size`.
const SIZES = [
  ["Small", "sm"],
  ["Medium", "default"],
  ["Large", "lg"],
];
const VARIANTS = [...TYPES.map(([, v]) => v), "outlined-dashed", "text-destructive"];

export default {
  title: "Buttons/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: VARIANTS },
    size: { control: "select", options: ["xs", ...SIZES.map(([, s]) => s)] },
    children: { control: "text" },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    loadingText: { control: "text" },
    onClick: { action: "clicked" },
  },
  args: { children: "Button", variant: "primary", size: "default", disabled: false, loading: false },
  render: (args) => <Button {...args} />,
};

export const Primary = {};
export const Destructive = { args: { variant: "destructive", children: "Delete" } };
export const Secondary = { args: { variant: "secondary" } };
export const Outlined = { args: { variant: "outlined" } };
export const DestructiveOutlined = { args: { variant: "outlined-destructive", children: "Delete" } };
export const Link = { args: { variant: "link" } };
export const Ghost = { args: { variant: "text" } };
export const Disabled = { args: { disabled: true } };
export const Loading = { args: { loading: true, loadingText: "Saving..." } };

const Cell = ({ children }) => <div className="flex h-12 items-center">{children}</div>;
const Head = ({ children }) => (
  <span className="text-(length:--font-size-sm)/(--font-line-height-sm) text-(--text-tertiary)">{children}</span>
);

/** Figma matrix: Type x Size, then Disabled and Loading (Medium). Hover each cell for the Hover state. */
export const AllTypes = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid grid-cols-[160px_repeat(5,max-content)] items-center gap-x-8 p-4">
      <span />
      {SIZES.map(([label]) => <Head key={label}>{label}</Head>)}
      <Head>Disabled</Head>
      <Head>Loading</Head>
      {TYPES.map(([label, variant]) => [
        <Head key={label}>{label}</Head>,
        ...SIZES.map(([sizeLabel, size]) => (
          <Cell key={label + sizeLabel}>
            <Button variant={variant} size={size}>Button</Button>
          </Cell>
        )),
        <Cell key={label + "disabled"}>
          <Button variant={variant} disabled>Button</Button>
        </Cell>,
        <Cell key={label + "loading"}>
          <Button variant={variant} loading loadingText="Loading" />
        </Cell>,
      ])}
    </div>
  ),
};
