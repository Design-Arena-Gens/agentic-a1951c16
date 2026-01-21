import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="rounded-3xl border border-white/10 bg-midnight/80 p-8 text-sm text-white/60">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="font-display text-xl text-white">NovaPulse AI</span>
          <p className="mt-1 max-w-md text-white/60">
            Synthetic storytelling engineered for brands that never sleep. Crafted by the NovaPulse collective.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="#build" className="hover:text-neon-blue">
            Persona builder
          </Link>
          <Link href="#content" className="hover:text-neon-blue">
            Content decks
          </Link>
          <a href="mailto:launch@novapulse.ai" className="hover:text-neon-blue">
            launch@novapulse.ai
          </a>
        </div>
      </div>
      <div className="mt-6 border-t border-white/10 pt-4 text-xs text-white/40">
        © {new Date().getFullYear()} NovaPulse Labs. All rights reserved.
      </div>
    </footer>
  );
}
