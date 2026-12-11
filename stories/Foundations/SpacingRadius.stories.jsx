import { Page, Section, TokenName, TokenValue, useTokens } from "./_tokens.jsx";

const SPACE = /^--space-\d+$/;
const RADIUS = /^--radius-(?!focus)/;
const BORDER = /^--border-width-/;

export default {
  title: "Foundations/Spacing & Radius",
  parameters: { layout: "fullscreen", controls: { disable: true } },
};

export const Spacing = {
  render: () => (
    <Page>
      <Section title="Spacing (Tailwind 4px scale: p-3 = space-12)">
        <div className="flex flex-col gap-2">
          {useTokens(SPACE).map(({ name, value }) => (
            <div key={name} className="grid grid-cols-[140px_1fr] items-center gap-4">
              <TokenName>{name.slice(2)}</TokenName>
              <div className="h-4 rounded-sm bg-(--brand-500)" style={{ width: `var(${name})` }} title={value} />
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};

export const Radius = {
  render: () => (
    <Page>
      <Section title="Radius (follows the brand; 0Runtime is square except full / fixed-sm)">
        <div className="grid grid-cols-6 gap-6">
          {useTokens(RADIUS).map(({ name, value }) => (
            <div key={name} className="flex flex-col gap-2">
              <div
                className="size-20 border border-(--border-strong) bg-(--bg-subtle)"
                style={{ borderRadius: `var(${name})` }}
              />
              <TokenName>{name.slice(2)}</TokenName>
              <TokenValue>{value}</TokenValue>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Border width">
        <div className="flex gap-6">
          {useTokens(BORDER).map(({ name, value }) => (
            <div key={name} className="flex flex-col gap-2">
              <div className="size-20 border-(--border-strong) bg-(--bg-subtle)" style={{ borderWidth: `var(${name})`, borderStyle: "solid" }} />
              <TokenName>{name.slice(2)}</TokenName>
              <TokenValue>{value}</TokenValue>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
