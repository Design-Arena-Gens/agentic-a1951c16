const playbooks = [
  {
    title: "Genesis Drop",
    description: "Spin up NovaPulse in 24 hours with launch scripts, voice packs, and cinematic loops tailored to your brand DNA.",
    bullets: ["Persona co-design", "Visual rig + motion", "60-day content runway"],
    investment: "$6.5K",
  },
  {
    title: "Always-on Studio",
    description: "Embed NovaPulse in your growth stack. Automate creative refreshes, TikTok trends, and CRM-sync’d conversion pushes.",
    bullets: ["Daily content slate", "AI community manager", "Paid media intelligence"],
    investment: "$12K/mo",
  },
  {
    title: "Enterprise Collective",
    description: "Coordinate multi-market influencer pods with legal guardrails, localization, and live analytics dashboards.",
    bullets: ["Multi-lingual orchestration", "Compliance workflows", "Dedicated growth strategists"],
    investment: "Custom",
  },
];

export default function LaunchPlaybooks() {
  return (
    <section className="space-y-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-8">
      <div className="flex flex-col gap-3">
        <h2 className="section-heading">Launch-ready playbooks</h2>
        <p className="section-subtitle max-w-3xl">
          Choose velocity. We plug NovaPulse into your marketing ops with film-grade visuals, real-time ops, and measurement baked in.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {playbooks.map((playbook) => (
          <div key={playbook.title} className="rounded-2xl border border-white/10 bg-midnight/80 p-6">
            <h3 className="font-display text-2xl text-white">{playbook.title}</h3>
            <p className="mt-3 text-sm text-white/70">{playbook.description}</p>
            <ul className="mt-5 space-y-2 text-sm text-white/70">
              {playbook.bullets.map((bullet) => (
                <li key={bullet}>• {bullet}</li>
              ))}
            </ul>
            <div className="mt-6 inline-flex items-center rounded-full border border-neon-blue/40 bg-white/10 px-4 py-2 text-sm text-neon-blue">
              {playbook.investment}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
