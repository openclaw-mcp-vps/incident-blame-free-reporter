export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Incident Response
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Generate Blame-Free<br />
          <span className="text-[#58a6ff]">Incident Reports</span> Automatically
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Analyze incident timelines and produce structured post-mortems focused on system improvements and process gaps — not individual blame.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $18/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">For DevOps teams and engineering managers</p>
      </section>

      {/* How it works */}
      <section className="mb-20 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { step: "1", title: "Input Incident Data", desc: "Enter timeline events, affected systems, and response actions via a structured form." },
          { step: "2", title: "AI Analysis", desc: "The system identifies contributing factors, gaps, and systemic patterns automatically." },
          { step: "3", title: "Export Report", desc: "Receive a polished, blame-free post-mortem ready to share with your team." }
        ].map(({ step, title, desc }) => (
          <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-[#58a6ff] text-2xl font-bold mb-2">{step}</div>
            <h3 className="text-white font-semibold mb-2">{title}</h3>
            <p className="text-[#8b949e] text-sm">{desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20 flex justify-center">
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 w-full max-w-sm text-center">
          <h2 className="text-white text-xl font-bold mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need for blameless culture</p>
          <div className="text-5xl font-extrabold text-white mb-1">$18<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-xs mb-6">Cancel anytime</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited incident reports",
              "AI-powered timeline analysis",
              "Blame-free language enforcement",
              "Export to PDF & Markdown",
              "Team collaboration",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-white text-2xl font-bold text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "What makes a report \"blame-free\"?",
              a: "Our AI is trained to reframe language around system conditions, process gaps, and environmental factors — removing personal attribution while preserving factual accuracy."
            },
            {
              q: "Can I integrate with PagerDuty or Jira?",
              a: "Yes. Pro subscribers can import incident data directly from PagerDuty, Jira, and Opsgenie to auto-populate timelines."
            },
            {
              q: "Is my incident data kept private?",
              a: "Absolutely. All data is encrypted at rest and in transit. We never use your incident data to train AI models."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Incident Blame-Free Reporter. All rights reserved.
      </footer>
    </main>
  );
}
