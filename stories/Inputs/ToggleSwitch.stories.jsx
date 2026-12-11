import { useState } from "react";
import { ToggleSwitch, ToggleSwitchItem } from "component-book";
import { icons } from "../_shared/fixtures.jsx";

const ITEMS = [
  { key: "grid", label: "Grid", Icon: icons.Settings },
  { key: "list", label: "List", Icon: icons.Search },
];

const Demo = ({ fullWidth }) => {
  const [active, setActive] = useState("grid");
  return (
    <div className={fullWidth ? "w-96 p-4" : "p-4"}>
      <ToggleSwitch fullWidth={fullWidth}>
        {ITEMS.map((item) => (
          <ToggleSwitchItem
            key={item.key}
            label={item.label}
            Icon={item.Icon}
            state={active === item.key ? "active" : "default"}
            onClick={() => setActive(item.key)}
          />
        ))}
      </ToggleSwitch>
    </div>
  );
};

export default {
  title: "Inputs/Toggle Switch",
  component: ToggleSwitch,
  subcomponents: { ToggleSwitchItem },
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
};

export const Default = { render: () => <Demo /> };
export const FullWidth = { render: () => <Demo fullWidth /> };
