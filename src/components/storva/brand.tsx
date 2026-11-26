import { Box } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({ tone = "default" }: { tone?: "default" | "inverse" }) {
  return (
    <a href="/#top" className="flex items-center gap-2" aria-label="STORVA home">
      <span className="grid size-9 place-items-center rounded-xl bg-primary-gradient text-primary-foreground shadow-cta">
        <Box className="size-5" />
      </span>
      <span
        className={cn(
          "font-display text-xl font-extrabold tracking-tight",
          tone === "inverse" && "text-deep-foreground",
        )}
      >
        STORVA<span className={tone === "inverse" ? "text-primary-glow" : "text-primary"}>.</span>
      </span>
    </a>
  );
}

export function Eyebrow({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "inverse" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]",
        tone === "inverse" ? "text-primary-glow" : "text-primary",
      )}
    >
      <span className={cn("h-px w-6", tone === "inverse" ? "bg-primary-glow/60" : "bg-primary/50")} />
      {children}
    </span>
  );
}
