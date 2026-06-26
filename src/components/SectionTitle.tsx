interface Props {
  eyebrow: string;
  title: string;
  description: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
}: Props) {
  return (
    <div className="max-w-3xl">

      <p className="mb-5 font-mono uppercase tracking-[0.3em] text-[#FFC801]">
        {eyebrow}
      </p>

      <h2 className="text-5xl font-bold leading-tight md:text-6xl">
        {title}
      </h2>

      <p className="mt-6 text-lg text-white/70">
        {description}
      </p>

    </div>
  );
}