import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/95 py-20 text-sm text-white/70">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#FFC801]">
              Armory AI
            </p>
            <p className="mt-5 max-w-2xl text-white/70">
              Modern AI automation for teams that need secure workflows, fast deployment, and transparent pricing.
            </p>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <p className="text-white/80">Contact</p>
            <div className="flex flex-wrap gap-4 text-sm text-white/70">
              <a href="mailto:sales@armory.ai" className="transition hover:text-white">
                sales@armory.ai
              </a>
              <a href="tel:+1234567890" className="transition hover:text-white">
                +1 (234) 567-890
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/40">
          © 2026 Armory AI. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
