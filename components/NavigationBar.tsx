import Link from "next/link";

const navItems = [
  { label: "Overview", href: "#top" },
  { label: "Persona", href: "#build" },
  { label: "Intelligence", href: "#intel" },
  { label: "Playbooks", href: "#playbooks" },
  { label: "FAQ", href: "#faq" },
];

export default function NavigationBar() {
  return (
    <nav className="sticky top-6 z-40 flex items-center justify-between rounded-full border border-white/10 bg-midnight/80 px-6 py-3 text-sm text-white/70 backdrop-blur">
      <Link href="#top" className="font-display text-lg text-white">
        NovaPulse
      </Link>
      <div className="hidden items-center gap-6 md:flex">
        {navItems.map((item) => (
          <a key={item.label} href={item.href} className="transition hover:text-neon-blue">
            {item.label}
          </a>
        ))}
      </div>
      <a
        href="mailto:launch@novapulse.ai"
        className="rounded-full border border-neon-blue/40 px-4 py-2 text-xs uppercase tracking-[0.3em] text-neon-blue transition hover:border-neon-purple/60 hover:text-neon-purple"
      >
        Launch Call
      </a>
    </nav>
  );
}
