/**
 * STORVA subscription plans — the single source for the pricing section.
 * Real configured limits: Free (25), Growth (100), Pro (1,000), Enterprise (Unlimited).
 */
export type Plan = {
  id: "free" | "starter" | "growth" | "pro" | "enterprise";
  name: string;
  /** Shown exactly as written. */
  price: string;
  /** Numeric price value for computation */
  priceNumber: number;
  /** Set only when confirmed; omitted means "not published yet". */
  productLimit: number;
  /** e.g. "month" — omitted while no billing interval is configured. */
  billingInterval?: string;
  summary: string;
  orderLimitText: string;
  storageText: string;
  aiCreditsText: string;
  features: { text: string; included: boolean; highlight?: boolean }[];
  cta: { label: string; href: string };
  recommended?: boolean;
  trialDays?: number;
};

/** Existing sign-up destination on the landing page. */
export const SIGNUP_HREF = "#start";

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    priceNumber: 0,
    productLimit: 25,
    summary: "Start your online store for free with up to 25 products.",
    orderLimitText: "50 orders / month",
    storageText: "100 MB media storage",
    aiCreditsText: "20 basic AI requests / mo",
    features: [
      { text: "Up to 25 Products", included: true },
      { text: "Storefront & Custom Link (/shop/name)", included: true },
      { text: "Live Store Designer & Themes", included: true },
      { text: "Order Management & Cash on Delivery", included: true },
      { text: "Basic AI Titles & Descriptions (20/mo)", included: true },
      { text: "In-App Order Notifications", included: true },
      { text: "Customer Order History & Records", included: true },
      { text: "WhatsApp Business Catalog Sync", included: false },
      { text: "Shiprocket Shipping & Courier Tracking", included: false },
      { text: "GST Invoicing & Tax Calculations", included: false },
      { text: "Advanced Marketing & Social AI", included: false },
      { text: "Online Payment Gateway (Razorpay)", included: false },
    ],
    cta: { label: "Start for Free", href: SIGNUP_HREF },
  },
  {
    id: "growth",
    name: "Growth",
    price: "₹249",
    priceNumber: 249,
    productLimit: 100,
    billingInterval: "month",
    summary: "Essential tools to automate shipping, invoicing and sell via WhatsApp.",
    orderLimitText: "500 orders / month",
    storageText: "1 GB media storage",
    aiCreditsText: "200 AI requests / mo",
    trialDays: 14,
    features: [
      { text: "Up to 100 Products", included: true, highlight: true },
      { text: "500 Orders per month", included: true },
      { text: "1 GB High-Speed Media Storage", included: true },
      { text: "WhatsApp Business Catalog Sync", included: true, highlight: true },
      { text: "Shiprocket Shipping & Live AWB Tracking", included: true, highlight: true },
      { text: "Automated GST & Tax Invoicing", included: true, highlight: true },
      { text: "AI Photo Feature Extraction (200/mo)", included: true },
      { text: "Customer Email & WhatsApp Alerts", included: true },
      { text: "Custom Promotional Banners", included: true },
      { text: "Customer Blacklisting & COD Controls", included: true },
      { text: "Advanced Marketing Copy & Social AI", included: false },
      { text: "Online Payment Gateway (Razorpay)", included: false },
    ],
    cta: { label: "Choose Growth", href: SIGNUP_HREF },
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹899",
    priceNumber: 899,
    productLimit: 1000,
    billingInterval: "month",
    summary: "Complete automation, online payments, and advanced AI for scaling stores.",
    orderLimitText: "5,000 orders / month",
    storageText: "10 GB media storage",
    aiCreditsText: "1,000 AI requests / mo",
    trialDays: 14,
    recommended: true,
    features: [
      { text: "Up to 1,000 Products", included: true, highlight: true },
      { text: "5,000 Orders per month", included: true },
      { text: "10 GB High-Speed Media Storage", included: true },
      { text: "Online Payments (UPI, Cards, Netbanking)", included: true, highlight: true },
      { text: "Full WhatsApp Business Integration", included: true },
      { text: "Shiprocket Auto-Ship & Real-Time Sync", included: true },
      { text: "Advanced Marketing & Social AI (1,000/mo)", included: true, highlight: true },
      { text: "Malayalam & Multi-Language AI Copy", included: true, highlight: true },
      { text: "Business Analytics & Sales Reports", included: true, highlight: true },
      { text: "GST HSN Reports & CSV Downloads", included: true },
      { text: "Daily Sales Email Digest", included: true },
      { text: "Priority Merchant Support", included: true },
    ],
    cta: { label: "Choose Pro", href: SIGNUP_HREF },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "₹2,499",
    priceNumber: 2499,
    productLimit: 10000,
    billingInterval: "month",
    summary: "Scale without limits for high-volume stores, brands and franchises.",
    orderLimitText: "Unlimited orders",
    storageText: "50 GB media storage",
    aiCreditsText: "5,000 AI requests / mo",
    features: [
      { text: "Unlimited Products & Orders", included: true },
      { text: "50 GB Media Storage", included: true },
      { text: "All AI Tools & Unlimited Quota", included: true },
      { text: "Custom API & ERP Integrations", included: true },
      { text: "Dedicated Account Manager", included: true },
      { text: "Custom SLA & 24/7 Phone Support", included: true },
    ],
    cta: { label: "Contact Sales", href: SIGNUP_HREF },
  },
];
