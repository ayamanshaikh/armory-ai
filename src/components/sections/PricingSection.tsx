"use client";

import { useMemo, useState } from "react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ToggleGroup from "@/components/ui/ToggleGroup";
import CurrencySwitcher from "@/components/ui/CurrencySwitcher";
import { billingOptions, currencyOptions, pricingPlans, type BillingCycle, type Currency } from "@/data/pricing";
import { calculatePricing, formatCurrency } from "@/lib/pricing";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [activePlan, setActivePlan] = useState(pricingPlans[1].id);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const pricing = useMemo(
    () =>
      pricingPlans.map((plan) => {
        const { monthlyPrice, annualTotal, annualEffective } = calculatePricing(plan.monthly, currency);
        return {
          ...plan,
          displayPrice: billingCycle === "monthly" ? monthlyPrice : annualEffective,
          billingHint:
            billingCycle === "monthly"
              ? "Billed monthly"
              : `Billed annually ${formatCurrency(annualTotal, currency)} total`,
        };
      }),
    [billingCycle, currency]
  );

  return (
    <section id="pricing" className="py-24">
      <Container>
        <div className="grid gap-12 xl:grid-cols-[1.2fr_1fr] xl:items-start">
          <div>
            <SectionTitle
              eyebrow="Pricing"
              title="Transparent pricing for every stage of AI adoption"
              description="Choose the plan that fits your team and grow with flexible billing, clear usage tiers, and predictable annual savings."
            />

            <div className="mt-10 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-3">
                <p className="text-sm uppercase tracking-[0.35em] text-[#FFC801]">Billing</p>
                <ToggleGroup
                  value={billingCycle}
                  options={billingOptions.map((option) => ({ label: option.label, value: option.value }))}
                  onChange={(value) => setBillingCycle(value as BillingCycle)}
                />
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-sm uppercase tracking-[0.35em] text-[#FFC801]">Currency</p>
                <CurrencySwitcher
                  value={currency}
                  options={currencyOptions.map((option) => ({ label: option.label, value: option.value }))}
                  onChange={(value) => setCurrency(value as Currency)}
                />
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[var(--surface)] p-6">
            <div className="flex flex-col gap-4 border-b border-white/10 pb-6">
              <p className="text-sm uppercase tracking-[0.35em] text-[#FFC801]">Pricing matrix</p>
              <p className="text-white/70">Select a plan to compare what you get for monthly versus annual billing.</p>
            </div>

            <div className="mt-6 grid gap-4">
              {pricing.map((plan) => {
                const active = plan.id === activePlan;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setActivePlan(plan.id)}
                    className={`group w-full rounded-[1.75rem] border p-5 text-left backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_30px_80px_rgba(255,200,1,.18)] ${
                      active ? "border-[#FFC801] bg-[#FFC801]/10" : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-[#FFC801]">{plan.badge}</p>
                        <h3 className="mt-2 text-xl font-semibold text-white">{plan.name}</h3>
                      </div>
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white/5">
                        <img src={plan.icon} alt={`${plan.name} icon`} className="h-6 w-6" />
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-white/70">{plan.headline}</p>
                    <p className="mt-6 text-3xl font-semibold text-white">{formatCurrency(plan.displayPrice, currency)}</p>
                    <p className="mt-2 text-sm text-white/60">{plan.billingHint}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12">
          {isDesktop ? (
            <div className="grid gap-4 md:grid-cols-3">
              {pricing.map((plan) => {
                const selected = plan.id === activePlan;
                return (
                  <div
                    key={plan.id}
                    className={`group rounded-[1.75rem] border bg-white/5 backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-4 hover:scale-[1.03] hover:shadow-[0_40px_90px_rgba(255,200,1,.20)] ${
                      selected ? "border-[#FFC801] bg-[#FFC801]/10" : "border-white/10 bg-white/5"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-[#FFC801]">{plan.name}</p>
                        <p className="mt-2 text-3xl font-semibold text-white">{formatCurrency(plan.displayPrice, currency)}</p>
                      </div>
                      <div className="rounded-3xl bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/80">
                        {billingCycle === "monthly" ? "Monthly" : "Annual"}
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-white/60">{plan.headline}</p>
                    <div className="mt-8 space-y-3">
                      {plan.features.map((feature) => (
                        <p key={feature} className="flex items-start gap-3 text-sm text-white/70">
                          <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[#FFC801]" />
                          {feature}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              {pricing.map((plan) => {
                const open = plan.id === activePlan;
                return (
                  <div key={plan.id} className="group rounded-[1.75rem] border border-white/10 bg-white/5 backdrop-blur-xl shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(255,200,1,.18)]">
                    <button
                      type="button"
                      onClick={() => setActivePlan(plan.id)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-[#FFC801]">{plan.name}</p>
                        <p className="mt-2 text-xl font-semibold text-white">{formatCurrency(plan.displayPrice, currency)}</p>
                      </div>
                      <span className="text-sm text-white/60">{open ? "Open" : "View"}</span>
                    </button>
                    <div className={`overflow-hidden transition-[max-height] duration-300 ${open ? "max-h-[1000px]" : "max-h-0"}`}>
                      <div className="border-t border-white/10 px-6 pb-6 pt-4">
                        <p className="text-sm text-white/70">{plan.billingHint}</p>
                        <p className="mt-4 text-sm text-white/60">{plan.headline}</p>
                        <div className="mt-6 space-y-3">
                          {plan.features.map((feature) => (
                            <p key={feature} className="flex items-start gap-3 text-sm text-white/70">
                              <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[#FFC801]" />
                              {feature}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
