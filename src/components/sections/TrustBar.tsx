const tools = [
  "n8n",
  "OpenAI",
  "Claude",
  "LangChain",
  "WhatsApp",
  "Stripe",
  "Next.js",
  "React Native",
  "Node.js",
  "Django",
  "PostgreSQL",
  "Redis",
];

export default function TrustBar() {
  return (
    <section aria-label="Tools we work with" className="overflow-hidden border-y border-white/8 py-5">
      <div className="animate-marquee flex w-max gap-12">
        {[...tools, ...tools].map((t, i) => (
          <span
            key={`${t}-${i}`}
            aria-hidden={i >= tools.length ? "true" : undefined}
            className="font-display whitespace-nowrap text-[17px] font-semibold text-slate-400"
          >
            {t}
          </span>
        ))}
      </div>
    </section>
  );
}
