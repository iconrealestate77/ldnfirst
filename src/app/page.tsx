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

function UnionJack({ id, className }: { id: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 60 30"
      className={className}
      role="img"
      aria-label="Union Jack flag"
    >
      <clipPath id={`${id}-s`}>
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <clipPath id={`${id}-t`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <g clipPath={`url(#${id}-s)`}>
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" strokeWidth="6" />
        <path
          d="M0,0 L60,30 M60,0 L0,30"
          clipPath={`url(#${id}-t)`}
          stroke="#c8102e"
          strokeWidth="4"
        />
        <path d="M30,0 v30 M0,15 h60" stroke="#ffffff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" strokeWidth="6" />
      </g>
    </svg>
  );
}

function SectionLabel({ number, text }: { number: string; text: string }) {
  return (
    <p className="section-label">
      <span>
        {number} / {text}
      </span>
    </p>
  );
}

function SampleTag() {
  return <span className="sample-tag">Sample</span>;
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
        <a href="#top" className="flex items-center gap-4">
          <UnionJack
            id="logo"
            className="h-7 w-14 rounded-sm border border-silver/40 shadow-[0_0_16px_rgba(200,16,46,0.5)]"
          />
          <span className="font-mono text-sm uppercase tracking-[0.3em]">
            {SITE_NAME}
          </span>
        </a>
        <nav className="flex gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <a href="#scorecard" className="hover:text-paper">Scorecard</a>
          <a href="#talking" className="hover:text-paper">Talking about</a>
          <a href="#good-news" className="hover:text-paper">Good news</a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6 pb-24">
        <section className="rise grid items-center gap-6 pt-8 pb-12 lg:grid-cols-2 lg:pt-16">
          <div>
            <span className="badge-glow">London · Live data preview</span>
            <h1 className="font-display mt-8 text-5xl leading-[1.02] md:text-7xl">
              How is London{" "}
              <span className="text-redbright">really doing?</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              The issues Londoners care about most, ranked by attention and shown
              next to the official figures. Every number will link to its source.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#scorecard" className="btn-glow">
                Explore the scorecard <span aria-hidden="true">→</span>
              </a>
              <a href="#talking" className="btn-ghost">
                What London is talking about
              </a>
            </div>
          </div>

          <div className="flag-stage">
            <div className="orbit orbit-a" aria-hidden="true" />
            <div className="orbit orbit-b" aria-hidden="true" />
            <div className="flag-card">
              <UnionJack id="hero" className="block h-full w-full" />
            </div>
          </div>
        </section>

        <section className="grid grid-cols-3 gap-4 pb-12">
          {["Safety", "Housing", "Transport"].map((p) => (
            <div key={p} className="pillar">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                Tracked
              </p>
              <p className="mt-2 text-lg md:text-2xl">{p}</p>
            </div>
          ))}
        </section>

        <section id="scorecard" className="py-14">
          <SectionLabel number="01" text="The scorecard" />
          <div className="mt-8 mb-8 flex items-end justify-between">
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
                    (s.tone === "good" ? "text-paper" : "text-redbright")
                  }
                >
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-muted">{s.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="talking" className="py-14">
          <SectionLabel number="02" text="What London is talking about" />
          <div className="mt-8 mb-8 flex items-end justify-between">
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

        <section id="good-news" className="py-14">
          <SectionLabel number="03" text="Good news and progress" />
          <div className="mt-8 mb-8 flex items-end justify-between">
            <h2 className="font-display text-4xl md:text-5xl">Good news and progress</h2>
            <SampleTag />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {goodNews.map((n) => (
              <article key={n.title} className="card p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-redbright">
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
          <p className="font-mono text-xs uppercase tracking-[0.18em]">Preview build · figures are placeholders</p>
        </div>
      </footer>
    </div>
  );
}
