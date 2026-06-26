import Container from "@/components/ui/Container";

const customers = [
  "Juno",
  "Atlas Labs",
  "Tessera",
  "Fusion One",
  "Orion",
];

export default function SocialProofSection() {
  return (
    <section id="trust" className="py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[var(--surface)] p-10 backdrop-blur-xl shadow-[0_40px_120px_rgba(0,0,0,.35)]">

          <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-[#FFC801]/10 blur-[120px]" />

          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">

            <div>

              <p className="text-sm uppercase tracking-[0.35em] text-[#FFC801]">
                Trusted by
              </p>

              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                AI teams rely on Armory to ship without risk.
              </h2>

            </div>

            <p className="max-w-xl text-white/70">
              From early-stage product teams to enterprise platforms,
              Armory AI delivers stable automation with strong governance.
            </p>

          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">

            {customers.map((customer) => (

              <div
                key={customer}
                className="
                  group
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  px-5
                  py-8
                  text-center
                  text-sm
                  font-medium
                  text-white/80
                  transition-all
                  duration-500
                  hover:-translate-y-3
                  hover:scale-105
                  hover:border-[#FFC801]/40
                  hover:bg-white/10
                  hover:text-white
                  hover:shadow-[0_25px_60px_rgba(255,200,1,.18)]
                "
              >
                {customer}
              </div>

            ))}

          </div>

        </div>
      </Container>
    </section>
  );
}