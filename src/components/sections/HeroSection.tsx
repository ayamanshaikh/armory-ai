import Container from "@/components/ui/Container";

export default function HeroSection() {
  return (
    <section id="product" className="relative overflow-hidden py-24">
      <Container>
        <div className="hero-surface relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-16 shadow-[0_50px_120px_rgba(0,0,0,.45)] sm:px-12 md:px-16">

          {/* Animated Background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-[#FFC801]/20 blur-[120px] animate-pulse" />
            <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-orange-500/20 blur-[120px] animate-pulse" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(0,0,0,.18))]" />
          </div>

          <div className="relative max-w-4xl">

            <p className="mb-6 inline-flex rounded-full border border-[#FFC801]/30 bg-[#FFC801]/10 px-5 py-2 text-xs uppercase tracking-[0.45em] text-[#FFC801] backdrop-blur-xl">
              PREMIUM AI SAAS
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Build intelligent
              <br />
              workflows with
              <br />
              confidence.
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-9 text-white/70">
              Armory AI helps modern teams deploy and govern AI automation
              at scale with secure orchestration, native billing insights,
              and enterprise-grade visibility.
            </p>

            <div className="mt-12 flex flex-wrap gap-5">

              <a
                href="#pricing"
                className="
                rounded-full
                bg-[#FFC801]
                px-8
                py-4
                font-semibold
                text-black
                transition-all
                duration-300
                hover:-translate-y-2
                hover:scale-105
                hover:shadow-[0_20px_50px_rgba(255,200,1,.45)]
                "
              >
                Explore Pricing
              </a>

              <a
                href="#contact"
                className="
                rounded-full
                border
                border-white/10
                bg-white/5
                px-8
                py-4
                font-semibold
                backdrop-blur-xl
                transition-all
                duration-300
                hover:-translate-y-2
                hover:bg-white/10
                hover:border-white/20
                "
              >
                Talk to Sales
              </a>

            </div>

            <div className="mt-20 grid gap-6 md:grid-cols-3">

              {[
                ["99.99%", "Uptime SLA"],
                ["20ms", "Avg. latency"],
                ["4.8/5", "Customer rating"],
              ].map(([value, label]) => (

                <div
                  key={label}
                  className="
                  group
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/5
                  p-7
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  hover:-translate-y-4
                  hover:scale-105
                  hover:border-[#FFC801]/40
                  hover:bg-white/10
                  hover:shadow-[0_30px_80px_rgba(255,200,1,.18)]
                  "
                >

                  <p className="text-5xl font-bold tracking-tight text-white transition-transform duration-500 group-hover:scale-105">
                    {value}
                  </p>

                  <p className="mt-4 text-white/60 group-hover:text-white/90 transition-colors">
                    {label}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}