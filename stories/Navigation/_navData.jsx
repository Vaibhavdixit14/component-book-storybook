import {
  AudioLines, BellDot, BookOpenText, Bot, Brain, BrainCircuit, ChartLine, ChartPie, CircleUser,
  ClipboardCheck, CreditCard, Database, Files, Hourglass, House, KeyRound, LayoutList, LifeBuoy,
  Mic, MicVocal, Phone, Radio, Rocket, Shield, SquareCode, Vibrate, Webhook,
} from "lucide-react";

const item = (label, icon, extra) => ({ label, icon, href: "#", ...extra });

const platform = [item("API Keys", KeyRound), item("Webhooks", Webhook), item("Compliance", Files), item("Billing", CreditCard)];

export const NAV = {
  rtc: [
    { items: [item("Home", House, { active: true })] },
    { label: "Monitor", items: [item("Sessions", LayoutList), item("Analytics", ChartPie), item("Alerts", BellDot)] },
    { label: "Media", items: [item("Recordings", Mic), item("Streaming", Radio)] },
    { label: "Telephony", items: [item("Telephony", Phone)] },
    { label: "Platform", items: platform },
  ],
  agents: [
    { items: [item("Home", House, { active: true })] },
    { label: "Build", items: [item("Agents", Bot), item("Knowledge Base", BookOpenText), item("Guardrail", Shield), item("Voice Studio", MicVocal)] },
    { label: "Observe", items: [item("Sessions", LayoutList), item("Alerts", BellDot)] },
    { label: "Testing & Evals", items: [item("Simulation", Hourglass), item("Evaluation", ClipboardCheck)] },
    { label: "Deploy", items: [item("Deployment", Rocket), item("Telephony", Phone), item("Batch Calling", Vibrate)] },
    { label: "Platform", items: platform },
  ],
  runtimeAgents: [
    { items: [item("Home", House, { active: true })] },
    { label: "Build", items: [item("Agents", Bot), item("Knowledge Base", BookOpenText), item("Memory", Brain), item("Guardrail", Shield), item("Voice Studio", MicVocal)] },
    { label: "Observe", items: [item("Sessions", LayoutList), item("Alerts", BellDot)] },
    { label: "Testing & Evals", items: [item("Simulation", Hourglass), item("Datasets", Database, { badge: "New" }), item("Evaluation", ClipboardCheck)] },
    { label: "Deploy", items: [item("Deployment", Rocket), item("Telephony", Phone), item("Batch Calling", Vibrate)] },
    { label: "Platform", items: platform },
  ],
  robotics: [
    { items: [item("Home", House, { active: true })] },
    { label: "Operate", items: [item("Sessions", LayoutList)] },
    { label: "Data", items: [item("Recordings", Mic), item("Datasets", Database)] },
    { label: "AI", items: [item("Training", BrainCircuit)] },
    { label: "Platform", items: [item("Usage", ChartLine), item("API Keys", KeyRound), item("Billing", CreditCard)] },
  ],
};

export const BOTTOM = [item("Developers", SquareCode), item("Support", LifeBuoy)];

export const PRODUCTS = {
  videosdk: [
    { value: "rtc", label: "RTC", icon: AudioLines },
    { value: "agents", label: "Agent", icon: CircleUser },
  ],
  runtime: [
    { value: "runtimeAgents", label: "Agent", icon: CircleUser },
    { value: "robotics", label: "Robotics", icon: Bot },
  ],
};

export const Wordmark = ({ children }) => (
  <span className="text-(length:--font-size-lg)/(--font-line-height-lg) font-semibold tracking-tight text-(--text-primary)">
    {children}
  </span>
);

export const Mark = ({ children }) => (
  <span className="flex size-6 items-center justify-center rounded-md bg-(--brand-500) text-(length:--font-size-sm)/(--font-line-height-sm) font-bold text-(--action-primary-fg)">
    {children}
  </span>
);
