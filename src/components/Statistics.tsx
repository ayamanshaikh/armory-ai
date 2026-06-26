import Container from "./Container";


export default function Statistics() {
  return (
    <section className="py-28 border-t border-white/10">

      <Container>

        <div className="grid gap-10 md:grid-cols-4">

          {[
            ["99.99%", "SLA"],
            ["15M+", "Requests"],
            ["320+", "Deployments"],
            ["120+", "Enterprise Clients"],
          ].map(([value, label]) => (

            <div
              key={label}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center"
            >
              <h3 className="text-5xl font-bold text-[#FFC801]">
                {value}
              </h3>

              <p className="mt-4 text-white/60">
                {label}
              </p>

            </div>

          ))}

        </div>

      </Container>

    </section>
  );
}