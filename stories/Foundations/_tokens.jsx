import { useEffect, useState } from "react";

// Every custom property declared on the theme root rule, in file order.
function themeTokenNames() {
  const names = [];
  for (const sheet of document.styleSheets) {
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    for (const rule of rules) {
      if (!rule.selectorText?.includes('[data-brand="videosdk"]')) continue;
      for (const prop of rule.style) if (prop.startsWith("--") && !names.includes(prop)) names.push(prop);
    }
  }
  return names;
}

/** Token names matching `pattern`, with their resolved values for the active brand. */
export function useTokens(pattern) {
  const [tokens, setTokens] = useState([]);
  useEffect(() => {
    // Read after the brand provider has set data-brand on <html>.
    const frame = requestAnimationFrame(() => {
      const style = getComputedStyle(document.documentElement);
      setTokens(
        themeTokenNames()
          .filter((n) => pattern.test(n))
          .map((name) => ({ name, value: style.getPropertyValue(name).trim() }))
      );
    });
    return () => cancelAnimationFrame(frame);
  }, [pattern]);
  return tokens;
}

export const groupBy = (tokens, keyOf) =>
  tokens.reduce((acc, t) => {
    const k = keyOf(t.name);
    (acc[k] ??= []).push(t);
    return acc;
  }, {});

export const Section = ({ title, children }) => (
  <section className="flex flex-col gap-3">
    <h2 className="text-(length:--font-size-lg)/(--font-line-height-lg) font-semibold text-(--text-primary)">{title}</h2>
    {children}
  </section>
);

export const TokenName = ({ children }) => (
  <code className="font-mono text-(length:--font-size-sm)/(--font-line-height-sm) text-(--text-secondary)">{children}</code>
);

export const TokenValue = ({ children }) => (
  <span className="font-mono text-(length:--font-size-sm)/(--font-line-height-sm) text-(--text-tertiary)">{children}</span>
);

export const Page = ({ children }) => <div className="flex w-[1100px] flex-col gap-10 p-8">{children}</div>;
