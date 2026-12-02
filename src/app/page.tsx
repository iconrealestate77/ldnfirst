// Working title only. The public brand name is still to be decided.
const SITE_NAME = "London Index";

type Tone = "good" | "bad";

const scorecard: { label: string; value: string; note: string; tone: Tone }[] = [
  { label: "Street robbery", value: "−4%", note: "vs last year", tone: "good" },
  { label: "Phone theft", value: "+9%", note: "vs last year", tone: "bad" },
  { label: "Average rent", value: "+6%", note: "vs last year", tone: "bad" },
  { label: "New homes started", value: "41%", note: "of annual target", tone: "bad" },
  { label: "Tube reliability", value: "94%", note: "services on time", tone: "good" },
  { label: "Air quality (NO₂)", value: "−8%", note: "vs last year", tone: "good" },
  { label: "Employment", value: "76%", note: "of working-age adults", tone: "good" },
  { label: "A&E 4-hour waits", value: "71%", note: "seen within target", tone: "bad" },
];

const topics: { name: string; score: number; check: string }[] = [
  { name: "Safety and policing", score: 92, check: "Robbery down, phone theft up" },
  { name: "Housing and rents", score: 88, check: "Rents up, new homes behind target" },
  { name: "Cost of living", score: 81, check: "Prices still rising faster than wages" },
  { name: "Transport", score: 74, check: "Reliability steady, fares up" },
  { name: "Health and the NHS", score: 66, check: "A&E waits above target" },
  { name: "Air and environment", score: 52, check: "Nitrogen dioxide falling" },
  { name: "Jobs and AI", score: 47, check: "Tech hiring up on last year" },
  { name: "Business and high streets", score: 39, check: "Openings and closures roughly level" },
];

const goodNews: { tag: string; title: string; why: string }[] = [
  {
    tag: "Safety",
    title: "Sample headline: a borough reports a fall in street theft",
    why: "Placeholder text. Real items will link to a dated source and a measurable outcome.",
  },
  {
    tag: "Transport",
    title: "Sample headline: a major line upgrade is completed",
    why: "Placeholder text. Each item will say why it matters for Londoners.",
  },
  {
    tag: "AI and tech",
    title: "Sample headline: a London lab announces new funding",
    why: "Placeholder text. Tech and AI progress will be shown alongside the problem data.",
  },
];

function SampleTag() {
  return <span className="sample-tag">Sample</span>;
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="flag-strip" aria-hidden="true" />

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#top" className="flex items-center gap-3">
          <span className="logo-mark" aria-hidden="true" />
          <span className="font-display text-2xl tracking-tight">{SITE_NAME}</span>
        </a>
        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-[0.2em] text-muted md:flex">
          <a href="#scorecard" className="hover:text-paper">Scorecard</a>
          <a href="#talking" className="hover:text-paper">Talking about</a>
          <a href="#good-news" className="hover:text-paper">Good news</a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6 pb-24">
        <section className="rise pt-12 pb-16 md:pt-20 md:pb-24">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
            What London is talking about, and what the data says
          </p>
          <h1 className="font-display mt-6 max-w-4xl text-5xl leading-[1.05] tracking-tight md:text-8xl">
            How is London <span className="italic text-silver">really</span> doing?
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            One place to see the issues Londoners care about most, ranked by
            attention, next to the official figures. Every number will link to
            its source.
          </p>
          <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-flagred/50 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-silver">
            <span className="h-2 w-2 rounded-full bg-flagred" aria-hidden="true" />
            Preview build · all figures are placeholders
          </div>
        </section>

        <section id="scorecard" className="py-12">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-4xl md:text-5xl">The London scorecard</h2>
            <SampleTag />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {scorecard.map((s) => (
              <div key={s.label} className="card p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  {s.label}
                </p>
                <p
                  className={
                    "font-display mt-4 text-5xl " +
                    (s.tone === "good" ? "text-paper" : "text-flagred")
                  }
                >
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-muted">{s.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="talking" className="py-12">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-4xl md:text-5xl">What London is talking about</h2>
            <SampleTag />
          </div>
          <div className="card divide-y divide-silver/10">
            {topics.map((t, i) => (
              <div
                key={t.name}
                className="grid items-center gap-4 p-5 md:grid-cols-[3rem_1fr_1fr_16rem]"
              >
                <span className="font-mono text-sm text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-lg">{t.name}</span>
                <span className="text-sm text-muted">Reality check: {t.check}</span>
                <div className="bar-track" aria-hidden="true">
                  <div className="bar-fill" style={{ width: t.score + "%" }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">
            Ranked by attention across news, searches and civic sources, using published weights.
          </p>
        </section>

        <section id="good-news" className="py-12">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-4xl md:text-5xl">Good news and progress</h2>
            <SampleTag />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {goodNews.map((n) => (
              <article key={n.title} className="card p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-flagred">
                  {n.tag}
                </p>
                <h3 className="font-display mt-4 text-2xl leading-snug">{n.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{n.why}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-silver/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted md:flex-row md:justify-between">
          <p>Built by Flsilabs. Data sources and methods will be published here.</p>
          <p className="font-mono text-xs uppercase tracking-[0.18em]">Preview build</p>
        </div>
      </footer>
    </div>
  );
}
