import { Page, Section, TokenName, TokenValue, useTokens } from "./_tokens.jsx";

const SIZES = /^--font-size-/;
const FAMILIES = /^--font-family-/;
const WEIGHTS = /^--font-weight-/;

export default {
  title: "Foundations/Typography",
  parameters: { layout: "fullscreen", controls: { disable: true } },
};

export const TypeScale = {
  render: () => {
    const sizes = useTokens(SIZES);
    return (
      <Page>
        <Section title="Type scale">
          <div className="flex flex-col divide-y divide-(--border-subtle)">
            {sizes.map(({ name, value }) => {
              const step = name.replace("--font-size-", "");
              return (
                <div key={name} className="grid grid-cols-[160px_1fr] items-baseline gap-6 py-3">
                  <div className="flex flex-col">
                    <TokenName>{step}</TokenName>
                    <TokenValue>
                      {value} / {`var(--font-line-height-${step})`}
                    </TokenValue>
                  </div>
                  <span
                    className="truncate text-(--text-primary)"
                    style={{ fontSize: `var(${name})`, lineHeight: `var(--font-line-height-${step})` }}
                  >
                    The quick brown fox jumps over the lazy dog
                  </span>
                </div>
              );
            })}
          </div>
        </Section>
      </Page>
    );
  },
};

export const FamiliesAndWeights = {
  render: () => {
    const families = useTokens(FAMILIES);
    const weights = useTokens(WEIGHTS);
    return (
      <Page>
        <Section title="Families">
          {families.map(({ name, value }) => (
            <div key={name} className="flex flex-col gap-1">
              <TokenName>{name.slice(2)}</TokenName>
              <span className="text-(length:--font-size-2xl)/(--font-line-height-2xl) text-(--text-primary)" style={{ fontFamily: `var(${name})` }}>
                Aa Bb Cc 0123456789
              </span>
              <TokenValue>{value}</TokenValue>
            </div>
          ))}
        </Section>
        <Section title="Weights">
          {weights.map(({ name, value }) => (
            <div key={name} className="grid grid-cols-[200px_1fr] items-baseline gap-6">
              <TokenName>{name.slice(2)} ({value})</TokenName>
              <span className="text-(length:--font-size-xl)/(--font-line-height-xl) text-(--text-primary)" style={{ fontWeight: `var(${name})` }}>
                Agent sessions
              </span>
            </div>
          ))}
        </Section>
      </Page>
    );
  },
};
