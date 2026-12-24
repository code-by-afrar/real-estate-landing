const WA = "971563700358";
const waLink = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
const mainWa = waLink("Hi Afrar, I run a real-estate agency and want the 7-day website system.");

const pains = [
  "Enquiries come in, but nobody follows up fast enough",
  "Updating listings means calling a developer every time",
  "Leads from your website, Instagram, and portals live in five different places",
  "Your website looks fine but doesn't bring enquiries",
];

const starter = [
  "Fast, mobile-first property website (your branding, your domain)",
  "Admin panel to add/edit listings yourself",
  "Instant WhatsApp alert for every new enquiry",
  "WhatsApp click-to-chat on every property page",
  "Basic SEO setup",
  "Training video for your team",
];

const pro = [
  "Everything in Starter",
  "CRM integration (Bitrix24 / Zoho)",
  "Built-in lead inbox",
  "Agent profile pages",
];

const steps = [
  ["WhatsApp chat (15 min)", "Tell me about your agency and listings. I confirm price and timeline in writing."],
  ["I build (7 days)", "You get a preview link to review. One round of revisions included."],
  ["Launch + training", "Site goes live on your domain, with a short video showing your team how to add listings and check leads."],
];

const faqs: [string, string][] = [
  ["Do I own the website?", "Yes. Domain, website, and content are yours. No lock-in."],
  ["Can my team update listings ourselves?", "Yes — add photos, price, and details in minutes from the admin panel."],
  ["What if I already have a CRM?", "I integrate with Bitrix24 and Zoho. No CRM? Use the built-in lead inbox and WhatsApp alerts."],
  ["What do you need from me?", "Your logo, company details, and listings (photos + details). I handle the rest."],
  ["Hosting and maintenance?", "Hosting setup included. Optional maintenance from AED 100/month."],
  ["Changes after launch?", "Small fixes free for 14 days. After that, maintenance plan or per-change quote."],
];

function WaButton({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer"
      className={`inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 font-semibold text-black transition hover:bg-amber-300 ${className}`}>
      {children}
    </a>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <span className="font-bold tracking-tight">Code By Afrar</span>
          <WaButton href={mainWa} className="px-5 py-2 text-sm">WhatsApp Me</WaButton>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-amber-400">For UAE Real Estate Agencies</p>
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl">Your listings. Your leads. One system.</h1>
          <p className="mt-6 max-w-xl text-lg text-neutral-300">
            I build real-estate websites for UAE agencies with a listings admin panel, CRM integration,
            and instant WhatsApp lead alerts — delivered in 7 days, at a fixed price.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <WaButton href={mainWa}>WhatsApp Me</WaButton>
            <a href="#pricing" className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 font-semibold transition hover:border-amber-400 hover:text-amber-300">See Pricing</a>
          </div>
          <p className="mt-8 text-sm text-neutral-400">Based in Dubai · Fixed price, no hourly billing · You own everything</p>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="rounded-3xl border border-white/10 bg-neutral-900 p-5 shadow-2xl">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-amber-400" /><span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-sm text-neutral-400">youragency.ae</span>
            </div>
            <div className="space-y-4 pt-5">
              {[["Marina 2BR Apartment","AED 1,850,000","Dubai Marina"],["JVC Studio","AED 620,000","Jumeirah Village Circle"],["Business Bay 1BR","AED 1,150,000","Business Bay"]].map(([title,price,area])=>(
                <div key={title} className="flex items-center justify-between rounded-2xl border border-white/10 bg-neutral-950 p-4">
                  <div><p className="font-semibold">{title}</p><p className="text-sm text-neutral-400">{area}</p></div>
                  <p className="font-bold text-amber-300">{price}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-6 -left-2 w-72 rounded-2xl border border-emerald-400/40 bg-neutral-900 p-4 shadow-2xl sm:-left-8">
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-400">WhatsApp · New Lead</p>
            <p className="mt-1 text-sm text-neutral-200">Ahmed (+971 50 ••• ••••) enquired about <span className="font-semibold">Marina 2BR — AED 1.85M</span>. Reply now.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-neutral-900/50">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Losing leads between WhatsApp, Excel, and your website?</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {pains.map((p) => (
              <div key={p} className="rounded-2xl border border-white/10 bg-neutral-950 p-6 text-neutral-200">{p}</div>
            ))}
          </div>
          <p className="mt-8 text-lg font-semibold text-amber-300">Every missed follow-up is a commission someone else closes.</p>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-bold sm:text-4xl">The 7-Day Real Estate Website System</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 p-8">
            <h3 className="text-xl font-bold">Starter</h3>
            <p className="mt-2 text-4xl font-bold">AED 4,900 <span className="text-base font-normal text-neutral-400">fixed</span></p>
            <ul className="mt-6 space-y-3 text-neutral-200">
              {starter.map((f) => <li key={f}>✓ {f}</li>)}
            </ul>
            <WaButton href={waLink("Hi Afrar, I want the Starter package (AED 4,900) for my agency.")} className="mt-8 w-full">Start with Starter</WaButton>
          </div>
          <div className="relative rounded-3xl border-2 border-amber-400 p-8">
            <span className="absolute -top-3 right-6 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-black">Most Popular</span>
            <h3 className="text-xl font-bold">Pro</h3>
            <p className="mt-2 text-4xl font-bold">AED 7,900 <span className="text-base font-normal text-neutral-400">fixed</span></p>
            <ul className="mt-6 space-y-3 text-neutral-200">
              {pro.map((f) => <li key={f}>✓ {f}</li>)}
            </ul>
            <WaButton href={waLink("Hi Afrar, I want the Pro package (AED 7,900) for my agency.")} className="mt-8 w-full">Start with Pro</WaButton>
          </div>
        </div>
        <p className="mt-6 text-neutral-400">Live in 7 days from content handover · 50% to start, 50% on launch · No hourly billing</p>
      </section>

      <section className="border-y border-white/10 bg-neutral-900/50">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Built for a Dubai real-estate company</h2>
          <p className="mt-6 max-w-3xl text-lg text-neutral-300">
            LuxSquare Properties needed a website their team could update without a developer, with leads
            flowing straight into their CRM. I built it in Next.js with a custom project-listing admin panel
            and BitrixCRM integration — delivered in 7 days.
          </p>
          <div className="mt-8 flex h-48 items-center justify-center rounded-3xl border border-dashed border-white/20 bg-neutral-950 text-neutral-500">LuxSquare Properties — project screenshot</div>
          <a href="https://codebyafrar.com" target="_blank" rel="noreferrer" className="mt-6 inline-block font-semibold text-amber-300 hover:text-amber-200">More of my work → codebyafrar.com</a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-bold sm:text-4xl">Simple process. No meetings that waste your time.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(([title, body], i) => (
            <div key={title} className="rounded-2xl border border-white/10 p-6">
              <p className="text-3xl font-bold text-amber-400">{i + 1}</p>
              <h3 className="mt-3 font-bold">{title}</h3>
              <p className="mt-2 text-neutral-300">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <h2 className="text-3xl font-bold sm:text-4xl">Questions</h2>
        <div className="mt-8 divide-y divide-white/10">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-5">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-2 text-neutral-300">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-neutral-900/50">
        <div className="mx-auto max-w-6xl px-5 py-20 text-center">
          <h2 className="text-3xl font-bold sm:text-5xl">Ready to stop losing leads?</h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-300">
            Message me on WhatsApp. Tell me about your agency, and I'll reply with a fixed price and timeline — no obligation.
          </p>
          <WaButton href={mainWa} className="mt-8 px-8 py-4 text-lg">Chat on WhatsApp</WaButton>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-neutral-400">
        <span>Muhamed Afrar — Full-stack developer, Dubai</span>
        <span className="flex gap-5">
          <div className="mt-8 flex h-48 items-center justify-center rounded-3xl border border-dashed border-white/20 bg-neutral-950 text-neutral-500">LuxSquare Properties — project screenshot</div>
          <a href="https://codebyafrar.com" target="_blank" rel="noreferrer" className="hover:text-amber-300">Portfolio</a>
          <a href="https://instagram.com/codebyafrar" target="_blank" rel="noreferrer" className="hover:text-amber-300">Instagram</a>
          <a href={mainWa} target="_blank" rel="noreferrer" className="hover:text-amber-300">WhatsApp</a>
        </span>
      </footer>

      <a href={mainWa} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 rounded-full bg-amber-400 px-5 py-3 font-bold text-black shadow-lg sm:hidden">
        WhatsApp
      </a>
    </main>
  );
}
