import { Skeleton, SkeletonGroup } from "component-book";

const SHAPES = ["text", "circle", "rect"];

export default {
  title: "Display/Skeleton",
  component: Skeleton,
  subcomponents: { SkeletonGroup },
  tags: ["autodocs"],
  argTypes: {
    shape: { control: "radio", options: SHAPES },
    className: { control: "text" },
  },
  args: { shape: "text" },
};

export const Shapes = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SkeletonGroup className="flex w-[360px] flex-col gap-4 p-4">
      {SHAPES.map((shape) => (
        <div key={shape} className="flex flex-col gap-2">
          <span className="text-(length:--font-size-sm)/(--font-line-height-sm) text-(--text-tertiary)">{shape}</span>
          <Skeleton shape={shape} />
        </div>
      ))}
    </SkeletonGroup>
  ),
};

export const CardPlaceholder = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SkeletonGroup
      label="Loading agent"
      className="flex w-[360px] flex-col gap-4 rounded-lg border border-(--border-subtle) bg-(--bg-subtle) p-4"
    >
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="w-2/3" />
          <Skeleton className="w-1/3" />
        </div>
      </div>
      <Skeleton shape="rect" />
    </SkeletonGroup>
  ),
};

export const ListPlaceholder = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SkeletonGroup label="Loading sessions" className="flex w-[420px] flex-col gap-3 p-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton shape="circle" className="size-8" />
          <Skeleton className="flex-1" />
          <Skeleton className="w-16" />
        </div>
      ))}
    </SkeletonGroup>
  ),
};
