import {
  scorecard,
  attention,
  sentimentTopics,
  headlines,
  goodNews,
} from "@/data/sample";

// Working title only. The public brand name is still to be decided.
const SITE_NAME = "London Index";

function formatScore(score: number) {
  return (score > 0 ? "+" : "−") + Math.abs(score).toFixed(2);
}

function sentimentLabel(score: number) {
  if (score <= -0.15) return "Negative";
  if (score >= 0.15) return "Positive";
  return "Neutral";
}

function labelColour(score: number) {
  if (score <= -0.15) return "text-redbright";
  if (score >= 0.15) return "text-[#8fb0ff]";
  return "text-muted";
}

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

function SentimentBar({ score }: { score: number }) {
  const half = Math.abs(score) * 50;
  const negative = score < 0;
  return (
    <div className="relative h-3 rounded-full bg-silver/10" aria-hidden="true">
      <div className="absolute inset-y-0 left-1/2 w-px bg-silver/40" />
      <div
        className="absolute inset-y-0 rounded-full"
        style={{
          width: half + "%",
          left: negative ? 50 - half + "%" : "50%",
          background: negative ? "var(--red-bright)" : "#5b86ff",
        }}
      />
    </div>
  );
}

export default function Home() {
  const headlinesAnalysed = sentimentTopics.reduce((sum, t) => sum + t.headlines, 0);
  const mostNegative = sentimentTopics.reduce((a, b) => (b.score < a.score ? b : a));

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
        <nav className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <a href="#scorecard" className="hover:text-paper">Scorecard</a>
          <a href="#talking" className="hover:text-paper">Talking about</a>
          <a href="#sentiment" className="hover:text-paper">Sentiment</a>
          <a href="#headlines" className="hover:text-paper">Headlines</a>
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
              An independent analysis of the news and public conversation in
              London. It shows which topics worry people most, next to the
              official figures. Every number will link to its source.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#scorecard" className="btn-glow">
                Explore the scorecard <span aria-hidden="true">→</span>
              </a>
              <a href="#headlines" className="btn-ghost">
                Latest headlines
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

        <section id="overview" className="py-10">
          <SectionLabel number="01" text="Overview" />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="card p-6">
              <div className="flex items-start justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Headlines analysed
                </p>
                <SampleTag />
              </div>
              <p className="font-display mt-4 text-5xl">
                {headlinesAnalysed.toLocaleString("en-GB")}
              </p>
            </div>
            <div className="card p-6">
              <div className="flex items-start justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Topics tracked
                </p>
                <SampleTag />
              </div>
              <p className="font-display mt-4 text-5xl">{sentimentTopics.length}</p>
            </div>
            <div className="card p-6">
              <div className="flex items-start justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Most negative topic
                </p>
                <SampleTag />
              </div>
              <p className="font-display mt-4 text-3xl text-redbright">
                {mostNegative.name}
              </p>
              <p className="mt-2 font-mono text-sm text-muted">
                {formatScore(mostNegative.score)}
              </p>
            </div>
          </div>
        </section>

        <section id="scorecard" className="py-14">
          <SectionLabel number="02" text="The scorecard" />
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
          <SectionLabel number="03" text="What London is talking about" />
          <div className="mt-8 mb-8 flex items-end justify-between">
            <h2 className="font-display text-4xl md:text-5xl">What London is talking about</h2>
            <SampleTag />
          </div>
          <div className="card divide-y divide-silver/10">
            {attention.map((t, i) => (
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

        <section id="sentiment" className="py-14">
          <SectionLabel number="04" text="Sentiment" />
          <div className="mt-8 mb-4 flex items-end justify-between">
            <h2 className="font-display text-4xl md:text-5xl">Average sentiment by topic</h2>
            <SampleTag />
          </div>
          <p className="mb-8 max-w-3xl text-muted">
            Scores run from −1 (very negative) to +1 (very positive). They come
            from news headlines, so they show how the media talks about each
            topic, not what Londoners feel.
          </p>
          <div className="card divide-y divide-silver/10">
            {sentimentTopics.map((t) => (
              <div
                key={t.name}
                className="grid items-center gap-3 p-5 md:grid-cols-[14rem_1fr_5rem_7rem]"
              >
                <span className="text-lg">{t.name}</span>
                <SentimentBar score={t.score} />
                <span className="font-mono text-sm text-muted md:text-right">
                  {formatScore(t.score)}
                </span>
                <span className="font-mono text-xs text-muted md:text-right">
                  {t.headlines} headlines
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="headlines" className="py-14">
          <SectionLabel number="05" text="News feed" />
          <div className="mt-8 mb-8 flex items-end justify-between">
            <h2 className="font-display text-4xl md:text-5xl">Latest headlines</h2>
            <SampleTag />
          </div>
          <div className="card divide-y divide-silver/10">
            {headlines.map((h) => (
              <article
                key={h.title}
                className="grid gap-2 p-5 md:grid-cols-[1fr_9rem] md:items-center"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-redbright">
                    {h.topic}
                  </p>
                  <h3 className="mt-2 text-lg leading-snug">{h.title}</h3>
                  <p className="mt-1 text-sm text-muted">{h.source}</p>
                </div>
                <p className={"font-mono text-sm md:text-right " + labelColour(h.score)}>
                  {sentimentLabel(h.score)} · {formatScore(h.score)}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="good-news" className="py-14">
          <SectionLabel number="06" text="Good news and progress" />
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
