import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-midnight via-slate-950 to-black p-10 shadow-2xl">
      <div className="absolute inset-0 bg-grid-radial opacity-70" aria-hidden />
      <div className="relative grid gap-8 lg:grid-cols-2">
        <div className="space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/70">
            AI INFLUENCER ENGINE
          </div>
          <h1 className="font-display text-4xl leading-tight text-white md:text-6xl">
            Launch <span className="bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue bg-clip-text text-transparent">NovaPulse</span> <br /> your tireless synthetic star.
          </h1>
          <p className="max-w-xl text-lg text-white/70">
            Generate cinematic content, engage fandoms, and grow communities with an AI influencer that syncs to your brand, orchestrates campaigns, and narrates your story 24/7.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#build"
              className="rounded-full bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue px-6 py-3 font-semibold text-white shadow-lg shadow-neon-blue/40 transition-transform hover:-translate-y-0.5 hover:shadow-neon-pink/30"
            >
              Build your persona
            </Link>
            <Link
              href="#content"
              className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white/80 transition hover:border-neon-blue/60 hover:text-neon-blue"
            >
              View content decks
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-6 text-white/60 md:grid-cols-4">
            <div>
              <dt className="text-xs uppercase tracking-wide">Campaign velocity</dt>
              <dd className="mt-1 font-display text-2xl text-white">4x</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide">Engagement lift</dt>
              <dd className="mt-1 font-display text-2xl text-white">+63%</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide">Markets covered</dt>
              <dd className="mt-1 font-display text-2xl text-white">27</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide">Latency to launch</dt>
              <dd className="mt-1 font-display text-2xl text-white">12 hrs</dd>
            </div>
          </dl>
        </div>
        <div className="grid place-items-center">
          <div className="relative flex aspect-square w-full max-w-md items-center justify-center rounded-[2.5rem] border border-white/10 bg-slate-950/70 p-8 shadow-[0_40px_80px_-30px_rgba(74,201,255,0.6)]">
            <div className="absolute -top-6 right-6 rounded-full border border-neon-blue/70 bg-white/5 px-4 py-2 text-xs uppercase text-neon-blue">
              Real-time rendering
            </div>
            <div className="absolute -bottom-6 left-0 rounded-full border border-neon-pink/60 bg-white/5 px-4 py-2 text-xs uppercase text-neon-pink">
              Persona DNA synced
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                poster="https://storage.googleapis.com/agent-assets/novapulse-preview.png"
              >
                <source src="https://storage.googleapis.com/agent-assets/ai-influencer-glow.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-neon-purple/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
