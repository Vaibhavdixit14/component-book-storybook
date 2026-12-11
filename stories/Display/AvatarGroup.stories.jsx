import { AvatarGroup } from "component-book";

const PEOPLE = [
  { name: "Ada Lovelace", src: "https://i.pravatar.cc/150?img=12" },
  { name: "Mia Moss" },
  { name: "Leo Tan" },
  { name: "Sara Ito" },
  { name: "Ravi Kumar" },
  { name: "Jane Cooper" },
  { name: "Omar Ali" },
];

export default {
  title: "Display/Avatar Group",
  component: AvatarGroup,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "radio", options: ["small", "medium"] },
    max: { control: { type: "number", min: 1, max: 6 } },
  },
  args: { avatars: PEOPLE.slice(0, 4), size: "medium", max: 4 },
};

export const Count2 = { args: { avatars: PEOPLE.slice(0, 2) } };
export const Count3 = { args: { avatars: PEOPLE.slice(0, 3) } };
export const Count4 = {};
export const Count4More = { name: "Count 4 + more", args: { avatars: PEOPLE } };

export const AllVariants = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid grid-cols-4 items-center gap-8 p-4">
      {["small", "medium"].flatMap((size) =>
        [2, 3, 4, 7].map((n) => <AvatarGroup key={`${size}-${n}`} size={size} avatars={PEOPLE.slice(0, n)} />)
      )}
    </div>
  ),
};
