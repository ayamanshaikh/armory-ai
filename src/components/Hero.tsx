"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center grid-bg">

      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">

        <div className="absolute -top-32 left-1/2 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-[#FFC801]/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[160px]" />

      </div>

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">

        <div className="hero-surface rounded-[36px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-12 md:p-20 shadow-[0_40px_120px_rgba(0,0,0,.45)]">

          <div className="max-w-3xl">

            <div className="inline-flex rounded-full border border-[#FFC801]/40 bg-[#FFC801]/10 px-5 py-2">

              <span className="font-mono text-sm tracking-[0.35em] text-[#FFC801]">
                AI AUTOMATION PLATFORM
              </span>

            </div>

            <h1 className="mt-8 text-6xl font-bold leading-[0.95] tracking-tight md:text-8xl">

              Power your
              <br />
              future with AI

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-white/70">

              Deploy enterprise-grade AI agents and automate complex
              workflows with secure infrastructure, lightning-fast execution,
              and seamless integrations.

            </p>

            <div className="mt-12 flex flex-wrap gap-5">

              <button className="rounded-xl bg-[#FFC801] px-8 py-4 font-semibold text-black shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(255,200,1,.35)]">

                Build Workflow

              </button>

              <button className="rounded-xl border border-white/15 bg-white/5 px-8 py-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">

                Learn More

              </button>

            </div>

            {/* Stats */}

            <div className="mt-20 grid gap-6 md:grid-cols-3">

              <div className="card-surface rounded-2xl p-8">

                <h2 className="text-5xl font-bold">99.99%</h2>

                <p className="mt-2 text-white/60">
                  Infrastructure Uptime
                </p>

              </div>

              <div className="card-surface rounded-2xl p-8">

                <h2 className="text-5xl font-bold">20ms</h2>

                <p className="mt-2 text-white/60">
                  Average Response
                </p>

              </div>

              <div className="card-surface rounded-2xl p-8">

                <h2 className="text-5xl font-bold">640K+</h2>

                <p className="mt-2 text-white/60">
                  Monthly AI Requests
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}