import { Page, Section, TokenName, groupBy, useTokens } from "./_tokens.jsx";

const PRIMITIVE = /^--(purple|blue|neutral|surface|green|yellow|orange|red|magenta|teal|lime|amber|rose|brand|brand-alt|alpha-[a-z]+|brand-alpha)-\d+$/;
const SEMANTIC = /^--(bg|text|icon|border|action|field|control|nav|tooltip|status|chart|avatar|table|skeleton|scrollbar|effect)-/;

const Swatch = ({ name, value }) => (
  <div className="flex flex-col gap-1.5" title={value}>
    <div className="h-12 rounded-md border border-(--border-subtle)" style={{ background: `var(${name})` }} />
    <TokenName>{name.slice(2)}</TokenName>
  </div>
);

const Grid = ({ tokens, cols = "grid-cols-8" }) => (
  <div className={`grid ${cols} gap-3`}>
    {tokens.map((t) => (
      <Swatch key={t.name} {...t} />
    ))}
  </div>
);

export default {
  title: "Foundations/Colors",
  parameters: { layout: "fullscreen", controls: { disable: true } },
};

export const Primitives = {
  render: () => {
    const groups = groupBy(useTokens(PRIMITIVE), (n) => n.slice(2).replace(/-\d+$/, ""));
    return (
      <Page>
        {Object.entries(groups).map(([ramp, tokens]) => (
          <Section key={ramp} title={ramp}>
            <Grid tokens={tokens} cols="grid-cols-10" />
          </Section>
        ))}
      </Page>
    );
  },
};

export const Semantic = {
  render: () => {
    const groups = groupBy(useTokens(SEMANTIC), (n) => n.slice(2).split("-")[0]);
    return (
      <Page>
        {Object.entries(groups).map(([group, tokens]) => (
          <Section key={group} title={group}>
            <Grid tokens={tokens} cols="grid-cols-6" />
          </Section>
        ))}
      </Page>
    );
  },
};
