import { Page, Section, TokenName, TokenValue, useTokens } from "./_tokens.jsx";

const SHADOW = /^--shadow-(sm|md|lg)$/;

export default {
  title: "Foundations/Elevation",
  parameters: { layout: "fullscreen", controls: { disable: true } },
};

export const Shadows = {
  render: () => (
    <Page>
      <Section title="Shadows">
        <div className="flex gap-10 bg-(--bg-canvas) p-10">
          {useTokens(SHADOW).map(({ name, value }) => (
            <div key={name} className="flex flex-col gap-3">
              <div className="size-32 rounded-xl border border-(--border-subtle) bg-(--bg-surface-raised)" style={{ boxShadow: `var(${name})` }} />
              <TokenName>{name.slice(2)}</TokenName>
              <TokenValue>{value}</TokenValue>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
