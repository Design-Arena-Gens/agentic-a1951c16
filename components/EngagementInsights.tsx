import { SparklesIcon, BoltIcon, GlobeAltIcon, ChartBarIcon } from "@heroicons/react/24/outline";

const insightCards = [
  {
    id: "engagement",
    title: "Adaptive engagement loops",
    description: "Signals remix every post based on channel heatmaps, ensuring NovaPulse stays aligned with fan energy.",
    icon: SparklesIcon,
    stat: "+63%",
    caption: "Avg. engagement lift",
  },
  {
    id: "speed",
    title: "Realtime production",
    description: "Spin up cinematic renders, captions, and hook variations in seconds with multi-modal diffusion pipelines.",
    icon: BoltIcon,
    stat: "12 min",
    caption: "From prompt to publish",
  },
  {
    id: "global",
    title: "Global resonance",
    description: "Auto-translated voice, cultural lexicons, and timezone optimization keep your influencer live across 27 markets.",
    icon: GlobeAltIcon,
    stat: "27",
    caption: "Markets localized",
  },
  {
    id: "growth",
    title: "Predictive growth",
    description: "Forecast momentum with machine-learned conversion curves tied to your CRM and paid media stack.",
    icon: ChartBarIcon,
    stat: "3.2x",
    caption: "Pipeline multiplier",
  },
];

export default function EngagementInsights() {
  return (
    <section className="space-y-8 rounded-3xl border border-white/10 bg-midnight/70 p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="section-heading">Operational intelligence</h2>
          <p className="section-subtitle mt-2 max-w-2xl">
            Monitor NovaPulse across every stage of the funnel. Predictive dashboards plug into your growth stack without custom wiring.
          </p>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-6 py-2 text-sm text-white/70">SOC2 & GDPR ready</span>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {insightCards.map((card) => (
          <div key={card.id} className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/10" aria-hidden />
            <card.icon className="h-8 w-8 text-neon-blue" />
            <h3 className="mt-4 font-display text-xl text-white">{card.title}</h3>
            <p className="mt-2 text-sm text-white/70">{card.description}</p>
            <div className="mt-6 flex items-baseline gap-2 text-white">
              <span className="font-display text-3xl">{card.stat}</span>
              <span className="text-xs uppercase tracking-[0.2em] text-white/50">{card.caption}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
