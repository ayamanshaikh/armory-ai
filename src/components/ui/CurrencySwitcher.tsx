"use client";

interface CurrencyOption {
  label: string;
  value: string;
}

interface Props {
  value: string;
  options: CurrencyOption[];
  onChange: (value: string) => void;
}

export default function CurrencySwitcher({ options, value, onChange }: Props) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 text-sm text-white/90">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-full px-3 py-2 transition-colors duration-200 ${
              active
                ? "bg-white text-slate-950"
                : "hover:bg-white/10"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
