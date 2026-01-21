const testimonials = [
  {
    name: "Zara Quinn",
    role: "VP Creator Strategy, Halo Labs",
    quote:
      "NovaPulse outperformed our human-led campaigns in six days. The content pipeline stayed on-brand while reacting in real time to community moments.",
  },
  {
    name: "Mikel Ortiz",
    role: "Head of Web3, FarSight",
    quote:
      "We deploy three simultaneous AI influencer arcs per quarter. The orchestration layer plugs into our CRM and surfaces hot leads within minutes.",
  },
  {
    name: "Priya Desai",
    role: "Global CMO, Aurawave",
    quote:
      "Our launch event reached 19 markets with localized voiceovers automatically. We trimmed production budgets by 46% without sacrificing craft.",
  },
];

const logos = ["Analog", "Singularity", "Vanta", "Pulse", "Synced", "Fluxwave"];

export default function SocialProof() {
  return (
    <section className="space-y-10 rounded-3xl border border-white/10 bg-white/5 p-8">
      <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="section-heading">Trusted by frontier brands</h2>
          <p className="section-subtitle mt-2">
            Top studios, DTC leaders, and Web3 pioneers deploy NovaPulse to sustain 24/7 presence across every channel.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 text-center text-white/60 sm:grid-cols-3">
            {logos.map((logo) => (
              <div key={logo} className="rounded-xl border border-white/10 bg-white/5 py-4 text-sm uppercase tracking-[0.3em]">
                {logo}
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial.name} className="rounded-2xl border border-white/10 bg-midnight/80 p-6">
              <p className="text-lg text-white/80">“{testimonial.quote}”</p>
              <footer className="mt-4 text-sm text-white/60">
                <span className="text-white">{testimonial.name}</span> · {testimonial.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
