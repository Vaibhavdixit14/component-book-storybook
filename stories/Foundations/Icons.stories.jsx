import {
  Settings,
  Search,
  Plus,
  Copy,
  Check,
  X,
  ChevronDown,
  Bell,
  User,
  Phone,
  Video,
  Trash2,
  Pencil,
  Download,
  Upload,
  Info,
  CircleAlert,
  TriangleAlert,
  BadgeCheck,
  Bot,
} from "lucide-react";
import { Page, Section, TokenName, useTokens } from "./_tokens.jsx";

const ICON_TOKENS = /^--icon-/;
const SAMPLE = { Settings, Search, Plus, Copy, Check, X, ChevronDown, Bell, User, Phone, Video, Trash2, Pencil, Download, Upload, Info, CircleAlert, TriangleAlert, BadgeCheck, Bot };
const SIZES = [["Small", "size-3"], ["Medium", "size-4"], ["Large", "size-5"]];

export default {
  title: "Foundations/Icons",
  parameters: { layout: "fullscreen", controls: { disable: true } },
};

export const Sizes = {
  render: () => (
    <Page>
      {SIZES.map(([label, cls]) => (
        <Section key={label} title={`${label} (${cls})`}>
          <div className="flex flex-wrap gap-4 text-(--icon-primary)">
            {Object.entries(SAMPLE).map(([n, Icon]) => (
              <Icon key={n} aria-label={n} className={cls} />
            ))}
          </div>
        </Section>
      ))}
    </Page>
  ),
};

export const Colors = {
  render: () => (
    <Page>
      <Section title="Icon colour tokens">
        <div className="grid grid-cols-4 gap-4">
          {useTokens(ICON_TOKENS).map(({ name }) => (
            <div key={name} className="flex items-center gap-3">
              <Settings className="size-5" style={{ color: `var(${name})` }} />
              <TokenName>{name.slice(2)}</TokenName>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
