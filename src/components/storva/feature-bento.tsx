import {
  BarChart3,
  CreditCard,
  MessageCircle,
  Package,
  Palette,
  RefreshCw,
  Rocket,
  ShoppingBag,
  Sparkles,
  Truck,
  type LucideIcon,
} from "lucide-react";

import { Eyebrow } from "@/components/storva/brand";
import {
  AiDraftMock,
  AnalyticsMock,
  CheckoutMock,
  DesignerMock,
  OrdersInventoryMock,
  ProductsMock,
  SetupMock,
  WhatsAppMock,
} from "@/components/storva/mockups";
import { Reveal } from "@/components/storva/reveal";
import { cn } from "@/lib/utils";

type Tone = "light" | "mint" | "tint-tr" | "tint-bl" | "deep";

const toneSurface: Record<Tone, string> = {
  light: "bg-card border-border",
  mint: "bg-mint border-border",
  "tint-tr": "bg-card border-border",
  "tint-bl": "bg-card border-border",
  deep: "bg-deep-gradient border-transparent text-deep-foreground",
};

const toneWell: Record<Tone, string> = {
  light: "bg-mint/80 ring-1 ring-border/70",
  mint: "bg-card/70 ring-1 ring-border/70",
  "tint-tr": "bg-mint/70 ring-1 ring-border/70",
  "tint-bl": "bg-mint/70 ring-1 ring-border/70",
  deep: "bg-deep-foreground/5 ring-1 ring-deep-foreground/10",
};

function BentoCard({
  index,
  icon: Icon,
  title,
  text,
  tone = "light",
  split = false,
  extra,
  children,
}: {
  index: number;
  icon: LucideIcon;
  title: string;
  text: string;
  tone?: Tone;
  split?: boolean;
  extra?: React.ReactNode;
  children: React.ReactNode;
}) {
  const deep = tone === "deep";
  return (
    <article
      className={cn(
        "group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border p-5 shadow-soft transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-elevated sm:p-6",
        toneSurface[tone],
        split && "lg:flex-row lg:items-center lg:gap-10 lg:p-8",
      )}
    >
      {tone === "tint-tr" && (
        <div className="pointer-events-none absolute inset-0 -z-10 bg-tint-tr" aria-hidden />
      )}
      {tone === "tint-bl" && (
        <div className="pointer-events-none absolute inset-0 -z-10 bg-tint-bl" aria-hidden />
      )}
      {deep && (
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-40 mask-fade-b"
          aria-hidden
        />
      )}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-card-spot opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />

      <div className={cn(split && "lg:w-[36%] lg:shrink-0")}>
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "grid size-11 place-items-center rounded-2xl ring-1 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105",
              deep
                ? "bg-deep-foreground/10 text-primary-glow ring-deep-foreground/15"
                : "bg-card text-primary shadow-soft ring-border",
            )}
          >
            <Icon className="size-5" strokeWidth={1.75} />
          </span>
          <span
            className={cn(
              "font-display text-xs font-semibold tabular-nums",
              deep ? "text-deep-muted" : "text-muted-foreground",
            )}
          >
            {String(index).padStart(2, "0")}
          </span>
        </div>
        <h3 className="mt-5 text-xl font-bold leading-tight sm:text-[1.4rem]">{title}</h3>
        <p
          className={cn(
            "mt-2 max-w-md text-[15px] leading-relaxed",
            deep ? "text-deep-muted" : "text-muted-foreground",
          )}
        >
          {text}
        </p>
        {extra}
      </div>

      <div
        className={cn(
          "relative mt-6 flex flex-1 items-center justify-center overflow-hidden rounded-2xl p-4 sm:p-5",
          toneWell[tone],
          split && "lg:mt-0 lg:self-stretch",
        )}
      >
        <div className="w-full transition-transform duration-500 ease-out group-hover:-translate-y-1">
          {children}
        </div>
      </div>
    </article>
  );
}

const waUpdates = [
  { icon: RefreshCw, title: "Stock updated", text: "Linen kurta · 6 left" },
  { icon: ShoppingBag, title: "New order", text: "Croissant box ×2" },
];

const insightTags = ["Sales", "Orders", "Top products"];

export function FeatureBento() {
  return (
    <section id="services" className="scroll-mt-16 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>One platform</Eyebrow>
          <h2 className="mt-4 text-[2rem] font-bold leading-[1.08] sm:text-5xl">
            Everything You Need to Run{" "}
            <span className="font-serif font-normal italic tracking-normal text-primary">
              Your Online Business.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
            Powerful tools. Simple workflows. One platform.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          <Reveal className="md:col-span-2 lg:col-span-7">
            <BentoCard
              index={1}
              icon={MessageCircle}
              tone="mint"
              title="WhatsApp-First Management"
              text="Add products, check orders and update stock through WhatsApp messages."
            >
              <div className="mx-auto grid max-w-sm gap-3 md:max-w-xl md:grid-cols-[minmax(0,1fr)_11.5rem] md:items-center">
                <WhatsAppMock />
                <div className="hidden gap-2.5 md:grid">
                  {waUpdates.map((u) => (
                    <div
                      key={u.title}
                      className="flex items-center gap-2.5 rounded-2xl border border-border bg-card p-2.5 shadow-soft"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                        <u.icon className="size-4" />
                      </span>
                      <span className="min-w-0 leading-tight">
                        <span className="block truncate text-[12px] font-semibold">{u.title}</span>
                        <span className="block truncate text-[11px] text-muted-foreground">
                          {u.text}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </BentoCard>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={80}>
            <BentoCard
              index={2}
              icon={Sparkles}
              tone="tint-tr"
              title="AI Product Creation"
              text="Generate product drafts from photos or keywords using AI."
            >
              <AiDraftMock className="mx-auto max-w-[17rem]" />
            </BentoCard>
          </Reveal>

          <Reveal className="lg:col-span-4">
            <BentoCard
              index={3}
              icon={Rocket}
              title="Easy Store Setup"
              text="Create and launch an online storefront without coding."
            >
              <SetupMock className="mx-auto max-w-xs" />
            </BentoCard>
          </Reveal>

          <Reveal className="md:col-span-2 lg:col-span-8" delay={80}>
            <BentoCard
              index={4}
              icon={Palette}
              tone="tint-bl"
              title="Live Store Designer"
              text="Customize colors, fonts, layouts and preview your store."
            >
              <DesignerMock />
            </BentoCard>
          </Reveal>

          <Reveal className="md:col-span-2 lg:col-span-4">
            <BentoCard
              index={5}
              icon={Package}
              title="Product Management"
              text="Manage product images, prices, stock and collections."
            >
              <ProductsMock className="mx-auto max-w-sm" />
            </BentoCard>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={80}>
            <BentoCard
              index={6}
              icon={Truck}
              tone="mint"
              title="Orders & Inventory"
              text="Track orders and manage product availability."
            >
              <OrdersInventoryMock className="mx-auto max-w-sm" />
            </BentoCard>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={160}>
            <BentoCard
              index={7}
              icon={CreditCard}
              tone="tint-tr"
              title="Online Payments"
              text="Accept UPI, cards and wallets through a simple checkout."
            >
              <CheckoutMock className="mx-auto max-w-[17rem]" />
            </BentoCard>
          </Reveal>

          <Reveal className="md:col-span-2 lg:col-span-12">
            <BentoCard
              index={8}
              icon={BarChart3}
              tone="deep"
              split
              title="Business Analytics"
              text="See your sales and business insights in one place."
              extra={
                <ul className="mt-5 flex flex-wrap gap-2">
                  {insightTags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-deep-foreground/15 bg-deep-foreground/5 px-3 py-1 text-xs font-medium text-deep-foreground/90"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              }
            >
              <AnalyticsMock className="mx-auto max-w-2xl" />
            </BentoCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
