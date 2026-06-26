interface Props {
  eyebrow: string;
  title: string;
  description: string;
}

export default function SectionTitle({ eyebrow, title, description }: Props) {
  return (
    <div className="max-w-3xl">
      <p className="mb-4 font-mono text-sm uppercase tracking-[0.35em] text-[#FFC801]">
        {eyebrow}
      </p>
      <h2 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-lg leading-8 text-white/70 sm:text-xl">
        {description}
      </p>
    </div>
  );
}
