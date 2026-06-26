import Container from "./Container";
import SectionTitle from "./SectionTitle";
import { features } from "@/data/features";

export default function Features() {
  return (
    <section
      id="features"
      className="border-t border-white/10 py-28"
    >
      <Container>

        <SectionTitle
          eyebrow="FEATURES"
          title="Build logic at scale."
          description="Design and deploy enterprise AI workflows with modular infrastructure."
        />

        <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {features.map((feature: { title: string; description: string }) => (
            <div
              key={feature.title}
              className="card-hover group rounded-3xl border border-white/10 bg-white/5 p-8"
            >

              <div className="mb-10 h-16 w-16 rounded-2xl bg-[#FFC801]/10" />

              <h3 className="text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-5 text-white/70">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </Container>
    </section>
  );
}