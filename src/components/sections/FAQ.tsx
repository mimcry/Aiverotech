const about =
  "AiveroTech is a software and AI studio that automates everyday business work. We build AI chatbots, AI phone receptionists, AI agents and n8n automations, plus the websites and mobile apps they power. We are based in Kathmandu, Nepal, and work with businesses in the US, Nepal and worldwide.";

const faqs = [
  {
    q: "What services does AiveroTech offer?",
    a: "Four main services: AI chatbots and agents, AI phone receptionists, n8n workflow automation, and AI-ready websites and mobile apps built with Next.js and React Native.",
  },
  {
    q: "What can AiveroTech automate for my business?",
    a: "Repetitive work such as answering common questions, taking bookings, following up leads, updating your CRM and sending daily reports. We connect the tools you already use, including email, sheets, payments and WhatsApp.",
  },
  {
    q: "What does an AI phone receptionist do?",
    a: "It answers your calls day or night in a natural voice, replies to questions, takes details, books meetings and sends your team a short summary of every call.",
  },
  {
    q: "What is n8n?",
    a: "n8n is a workflow automation tool that connects your apps with simple rules: when one thing happens, do the next. We add AI to those workflows so they can read, decide and reply.",
  },
  {
    q: "How much does an AI chatbot or automation cost?",
    a: "It depends on what it needs to do. A simple question-and-answer bot is a small project, and a booking agent connected to your calendar and CRM is a bigger one. We scope it with you on a free call.",
  },
  {
    q: "How do I get started with AiveroTech?",
    a: "Book a free call at a time that suits you, or send the contact form on this page and we reply within 24 hours. We use the call to map one workflow AI can take off your plate.",
  },
  {
    q: "Is AiveroTech the same company as Aivero?",
    a: "No. AiveroTech is a software and AI studio in Kathmandu, Nepal, and our website is aiverotech.com. Aivero AS is a separate company from Norway that works on 3D vision and uses the name @aiverotech on some social accounts.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [{ q: "What is AiveroTech?", a: about }, ...faqs].map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function FAQ() {
  return (
    <section id="about" className="bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.08em] text-primary">
            About &amp; FAQ
          </span>
          <h2 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-[42px]">
            What is AiveroTech?
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-slate-600">{about}</p>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border-t border-slate-200 pt-6">
              <h3 className="text-[19px] font-bold leading-snug">{q}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
