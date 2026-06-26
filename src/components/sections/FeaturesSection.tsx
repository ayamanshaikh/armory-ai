import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { features } from "@/data/features";

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24">
      <Container>
        <SectionTitle
          eyebrow="Capabilities"
          title="Everything you need to automate complex workflows"
          description="Rapidly spin up AI clones, orchestrate secure actions, and monitor lifecycle events with fine-grained control."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="
                group
                card-surface
                rounded-[2rem]
                p-8
                backdrop-blur-xl
                transition-all
                duration-500
                hover:-translate-y-3
                hover:scale-[1.03]
                hover:border-[#FFC801]/40
                hover:bg-white/10
                hover:shadow-[0_30px_80px_rgba(255,200,1,0.18)]
              "
            >
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-[#FFC801]/10 text-[#FFC801] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                <img
                  src="/SVGs/arrow-path.svg"
                  alt="feature icon"
                  className="h-6 w-6"
                />
              </div>

              <h3 className="text-2xl font-semibold text-white transition-transform duration-500 group-hover:translate-x-1">
                {feature.title}
              </h3>

              <p className="mt-4 text-white/70 transition-all duration-500 group-hover:text-white/90">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}