import { BillingCycle, Currency, currencyRates, currencySymbols } from "@/data/pricing";

export function formatCurrency(value: number, currency: Currency) {
  return `${currencySymbols[currency]}${value.toLocaleString("en-US")}`;
}

export function getExchangeRate(currency: Currency) {
  return currencyRates[currency] ?? 1;
}

export function calculatePricing(monthly: number, currency: Currency) {
  const rate = getExchangeRate(currency);
  const monthlyPrice = Math.round(monthly * rate);
  const annualTotal = Math.round(monthly * 12 * 0.8 * rate);
  const annualEffective = Math.round(annualTotal / 12);

  return {
    monthlyPrice,
    annualTotal,
    annualEffective,
  };
}

export function pricingLabel(billing: BillingCycle, annualTotal: number) {
  return billing === "monthly"
    ? "Billed monthly"
    : `Billed annually ${annualTotal.toLocaleString("en-US")} total`;
}
