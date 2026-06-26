"use client";

interface ToggleOption {
  label: string;
  value: string;
}

interface Props {
  value: string;
  options: ToggleOption[];
  onChange: (value: string) => void;
}

export default function ToggleGroup({ options, value, onChange }: Props) {
  return (
    <div className="inline-flex rounded-full bg-white/5 p-1 text-sm text-white/80 shadow-sm">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-full px-4 py-2 transition-colors duration-200 ${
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
