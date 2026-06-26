import Container from "@/components/ui/Container";

const stats = [
  ["640K+", "Monthly requests"],
  ["180+", "Enterprise clients"],
  ["34%", "Workflow efficiency"],
  ["1200+", "AI automations"],
];

export default function StatisticsSection() {
  return (
    <section className="py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[var(--surface)] p-8 backdrop-blur-xl shadow-[0_40px_120px_rgba(0,0,0,.35)] md:p-10">

          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#FFC801]/10 blur-[120px]" />

          <div className="flex flex-col gap-3 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <p className="text-sm uppercase tracking-[0.35em] text-[#FFC801]">
                Trusted by teams
              </p>

              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Built for fast-moving product and operations teams.
              </h2>

            </div>

            <p className="max-w-xl text-base leading-7 text-white/70">
              Armory AI gives engineering, growth and security teams the
              observability they need to deploy AI safely.
            </p>

          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {stats.map(([value, label]) => (

              <div
                key={label}
                className="
                  group
                  rounded-[1.75rem]
                  border
                  border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  p-8
                  text-center
                  transition-all
                  duration-500
                  hover:-translate-y-4
                  hover:scale-[1.04]
                  hover:border-[#FFC801]/40
                  hover:bg-white/10
                  hover:shadow-[0_30px_80px_rgba(255,200,1,.18)]
                "
              >

                <p className="text-5xl font-bold tracking-tight text-white transition-transform duration-500 group-hover:scale-105">
                  {value}
                </p>

                <p className="mt-4 text-sm text-white/60 transition-colors duration-500 group-hover:text-white">
                  {label}
                </p>

              </div>

            ))}

          </div>

        </div>
      </Container>
    </section>
  );
}