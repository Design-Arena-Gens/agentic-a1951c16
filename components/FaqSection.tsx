const faqs = [
  {
    question: "How does NovaPulse produce videos?",
    answer:
      "We blend diffusion render engines with motion-capture rigs trained on your brand guidelines. The pipeline outputs 9:16, 1:1, and 16:9 formats in under 15 minutes, ready to publish.",
  },
  {
    question: "Can NovaPulse stay compliant with our legal team?",
    answer:
      "Absolutely. Every script and render is versioned with audit trails, flagged keywords, and approval workflows so your counsel signs off before anything ships.",
  },
  {
    question: "Do you integrate with existing Martech stacks?",
    answer:
      "Yes. Webhooks and native connectors sync with HubSpot, Salesforce, Klaviyo, TikTok Ads Manager, and more — no custom engineering required.",
  },
  {
    question: "What data do you need to get started?",
    answer:
      "Share your brand deck, tone guidelines, and current campaign goals. Our intake model builds a persona blueprint and maps it to NovaPulse’s narrative engines.",
  },
];

export default function FaqSection() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-midnight/80 p-8">
      <div>
        <h2 className="section-heading">Answers before liftoff</h2>
        <p className="section-subtitle mt-2 max-w-3xl">
          Everything you need to brief stakeholders and activate NovaPulse without friction.
        </p>
      </div>
      <div className="space-y-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="group rounded-2xl border border-white/10 bg-white/5 p-6">
            <summary className="cursor-pointer list-none text-lg font-semibold text-white">
              <span className="text-white group-open:text-neon-blue">{faq.question}</span>
            </summary>
            <p className="mt-3 text-sm text-white/70">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
