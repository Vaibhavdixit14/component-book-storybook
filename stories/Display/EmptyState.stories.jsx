import { EmptyState } from "component-book";

const TYPES = {
  "no-data": { title: "No phone numbers yet", message: "Buy a phone number to start making and receiving calls with your agents.", buttons: [{ label: "Buy number" }, { label: "Learn more", type: "secondary" }] },
  "no-results": { title: "No results", message: "Nothing matches these filters. Try a different search.", buttons: [{ label: "Clear filters" }] },
  error: { title: "Couldn't load numbers", message: "Something went wrong on our side. Try again in a moment.", buttons: [{ label: "Try again" }] },
  "first-use": { title: "Create your first agent", message: "Agents answer calls and chats for you. Set one up in a few minutes.", buttons: [{ label: "Create agent" }] },
};

export default {
  title: "Display/Empty State",
  component: EmptyState,
  tags: ["autodocs"],
  argTypes: {
    type: { control: "select", options: Object.keys(TYPES) },
    size: { control: "radio", options: ["small", "large"] },
    title: { control: "text" },
    message: { control: "text" },
    buttons: { control: "object" },
    Icon: { control: false },
  },
  args: { type: "no-data", size: "large", ...TYPES["no-data"] },
};

export const NoData = {};
export const NoResults = { args: { type: "no-results", ...TYPES["no-results"] } };
export const Error = { args: { type: "error", ...TYPES.error } };
export const FirstUse = { args: { type: "first-use", ...TYPES["first-use"] } };
export const Small = { args: { size: "small" } };
export const NoButtons = { args: { buttons: [] } };
