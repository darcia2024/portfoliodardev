import {
  siDrizzle,
  siFigma,
  siFramer,
  siLinear,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siTailwindcss,
  siTrpc,
  siTypescript,
  siV0,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import { BrainCircuit, CodeXml, Layers, MessageSquareCode, Sparkles, type LucideIcon } from "lucide-react";

/** Brand marks from simple-icons, keyed by STACK_ITEMS slug. */
const BRAND: Record<string, SimpleIcon> = {
  "next-js": siNextdotjs,
  react: siReact,
  typescript: siTypescript,
  tailwindcss: siTailwindcss,
  "framer-motion": siFramer,
  "node-js": siNodedotjs,
  prisma: siPrisma,
  postgresql: siPostgresql,
  drizzle: siDrizzle,
  trpc: siTrpc,
  vercel: siVercel,
  v0: siV0,
  figma: siFigma,
  linear: siLinear,
};

/** simple-icons has no mark for these, so they get a plain icon instead. */
const FALLBACK: Record<string, LucideIcon> = {
  zustand: Layers,
  openai: Sparkles,
  "llm-integration": BrainCircuit,
  "prompt-engineering": MessageSquareCode,
  vscode: CodeXml,
};

/** A one-colour logo for a stack item that follows the surrounding text colour. */
export function StackLogo({ slug, className = "h-3.5 w-3.5" }: { slug: string; className?: string }) {
  const brand = BRAND[slug];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={`shrink-0 ${className}`}>
        <path d={brand.path} />
      </svg>
    );
  }
  const Icon = FALLBACK[slug];
  return Icon ? <Icon aria-hidden strokeWidth={1.75} className={`shrink-0 ${className}`} /> : null;
}
