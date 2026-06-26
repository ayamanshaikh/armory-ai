export type BillingCycle = "monthly" | "annual";
export type Currency = "USD" | "EUR" | "INR";

export interface PricingPlan {
  id: string;
  name: string;
  headline: string;
  monthly: number;
  features: string[];
  badge: string;
  icon: string;
}

export const currencyOptions = [
  { label: "USD", value: "USD" },
  { label: "EUR", value: "EUR" },
  { label: "INR", value: "INR" },
] as const;

export const billingOptions = [
  { label: "Monthly", value: "monthly" },
  { label: "Annual", value: "annual" },
] as const;

export const currencyRates: Record<Currency, number> = {
  USD: 1,
  EUR: 0.93,
  INR: 82,
};

export const currencySymbols: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  INR: "₹",
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    headline: "Launch AI workflows fast",
    monthly: 39,
    badge: "Best for teams",
    icon: "/SVGs/cube-16-solid.svg",
    features: [
      "Unlimited AI tasks",
      "5 active workflows",
      "Standard data retention",
      "Email support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    headline: "Scale confidently",
    monthly: 99,
    badge: "Most popular",
    icon: "/SVGs/arrow-trending-up.svg",
    features: [
      "Unlimited AI tasks",
      "20 active workflows",
      "Priority data logs",
      "Slack support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    headline: "Govern AI at scale",
    monthly: 199,
    badge: "Built for enterprises",
    icon: "/SVGs/cog-8-tooth.svg",
    features: [
      "Unlimited AI tasks",
      "Custom SLA",
      "Dedicated architecture reviews",
      "24/7 enterprise support",
    ],
  },
];
