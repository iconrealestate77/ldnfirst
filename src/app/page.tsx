import crimeJson from "@/data/live-crime.json";
import {
  scorecard,
  attention,
  sentimentTopics,
  headlines,
  goodNews,
} from "@/data/sample";

// Working title only. The public brand name is still to be decided.
const SITE_NAME = "London Index";

type Indicator = {
  id: string;
  label: string;
  series: number[];
  last12: number;
  prev12: number;
  change_pct: number | null;
  direction: "improving" | "worsening" | "stable" | "unknown";
};

type CrimeData = {
  source: {
    name: string;
    dataset: string;
    dataset_page: string;
    file: string;
    licence: string;
    retrieved_utc: string;
  };
  first_month: string;
  latest_month: string;
  months: string[];
  stable_band_pct: number;
  indicators: Indicator[];
};

const crime = crimeJson as unknown as CrimeData;

const BLUE = "#5b86ff";
const RED = "var(--red-bright)";
const SILVER = "var(--silver)";

const indicatorNotes: Record<string, string> = {
  robbery: "Theft using force or the threat of force, from people or businesses.",
  theft_person: "Includes pickpocketing and snatch theft.",
  burglary_residential: "Break-ins at homes and buildings in their grounds.",
  weapons:
    "Mostly recorded when police find a weapon, so a rise can reflect more police activity rather than more weapons.",
  violence:
    "A broad category that includes harassment and violence without injury.",
  violence_injury: "A narrower measure of violence that causes harm.",
  vehicle: "Thefts of and from vehicles, and interfering with vehicles.",
};

function formatScore(score: number) {
  return (score > 0 ? "+" : "−") + Math.abs(score).toFixed(2);
}

function formatPct(value: number | null) {
  if (value === null) return "n/a";
  return (value > 0 ? "+" : value < 0 ? "−" : "") + Math.abs(value).toFixed(1) + "%";
}

function formatCount(value: number) {
  return value.toLocaleString("en-GB");
}

function monthName(ym: string, style: "long" | "short") {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleString("en-GB", {
    month: style,
    year: "numeric",
    timeZone: "UTC",
  });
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

function directionColour(direction: Indicator["direction"]) {
  if (direction === "improving") return BLUE;
  if (direction === "worsening") return RED;
  return SILVER;
}

function directionText(direction: Indicator["direction"]) {
  if (direction === "improving") return "Improving";
  if (direction === "worsening") return "Needs work";
  if (direction === "stable") return "Stable";
  return "Not enough data";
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

function LiveTag() {
  return (
    <span
      className="sample-tag"
      style={{ borderColor: "rgba(91,134,255,0.6)", color: "#8fb0ff" }}
    >
      Live
    </span>
  );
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
          background: negative ? "var(--red-bright)" : BLUE,
        }}
      />
    </div>
  );
}

function Sparkline({ values, colour }: { values: number[]; colour: string }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 120;
      const y = 30 - ((v - min) / span) * 28;
      return x.toFixed(1) + "," + y.toFixed(1);
    })
    .join(" ");
  return (
    <svg
      viewBox="0 0 120 32"
      preserveAspectRatio="none"
      className="mt-4 h-10 w-full"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke={colour}
        strokeWidth="1.6"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IndicatorCard({ item }: { item: Indicator }) {
  const colour = directionColour(item.direction);
  const arrow =
    item.change_pct === null ? "" : item.change_pct > 0 ? "▲" : item.change_pct < 0 ? "▼" : "■";
  const note = indicatorNotes[item.id];
  return (
    <article className="card p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          {item.label}
        </p>
        <span
          className="font-mono text-[10px] uppercase tracking-[0.18em]"
          style={{ color: colour }}
        >
          {directionText(item.direction)}
        </span>
      </div>
      <p className="font-display mt-4 text-5xl" style={{ color: colour }}>
        {arrow} {formatPct(item.change_pct)}
      </p>
      <p className="mt-2 text-sm text-muted">
        {formatCount(item.last12)} recorded in the last 12 months, against{" "}
        {formatCount(item.prev12)} in the 12 months before.
      </p>
      <Sparkline values={item.series} colour={colour} />
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        24-month trend
      </p>
      {note ? <p className="mt-3 text-xs leading-relaxed text-muted">{note}</p> : null}
    </article>
  );
}

function Group({
  title,
  items,
  colour,
}: {
  title: string;
  items: Indicator[];
  colour: string;
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <p
        className="mb-4 font-mono text-xs uppercase tracking-[0.22em]"
        style={{ color: colour }}
      >
        {title} · {items.length}
      </p>
      <div className="grid gap-4">
        {items.map((i) => (
          <IndicatorCard key={i.id} item={i} />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const headlinesAnalysed = sentimentTopics.reduce((sum, t) => sum + t.headlines, 0);
  const mostNegative = sentimentTopics.reduce((a, b) => (b.score < a.score ? b : a));

  const total = crime.indicators.find((i) => i.id === "total");
  const parts = crime.indicators.filter((i) => i.id !== "total");
  const improving = parts.filter((i) => i.direction === "improving");
  const worsening = parts.filter((i) => i.direction === "worsening");
  const steady = parts.filter(
    (i) => i.direction === "stable" || i.direction === "unknown",
  );

  const m = crime.months;
  const recentStart = m[m.length - 12];
  const prevStart = m[m.length - 24];
  const prevEnd = m[m.length - 13];

  const otherIndicators = scorecard.filter(
    (s) => s.label !== "Street robbery" && s.label !== "Phone theft",
  );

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
          <a href="#safety" className="hover:text-paper">Safety</a>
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
            <span className="badge-glow">London · Preview</span>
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
              <a href="#safety" className="btn-glow">
                See what is improving <span aria-hidden="true">→</span>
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

        <section id="safety" className="py-14">
          <SectionLabel number="02" text="Safety: what is improving, what needs work" />
          <div className="mt-8 mb-4 flex items-end justify-between gap-4">
            <h2 className="font-display text-4xl md:text-5xl">Crime in London</h2>
            <LiveTag />
          </div>
          <p className="mb-8 max-w-3xl text-muted">
            Latest 12 months ({monthName(recentStart, "short")} to{" "}
            {monthName(crime.latest_month, "short")}) compared with the 12 months
            before ({monthName(prevStart, "short")} to {monthName(prevEnd, "short")}).
            Fewer recorded crimes counts as improving. A change of less than{" "}
            {crime.stable_band_pct}% counts as stable.
          </p>

          {total ? (
            <div className="card mb-8 grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  {total.label}
                </p>
                <p className="mt-3 text-lg">
                  {formatCount(total.last12)} crimes recorded in the last 12 months,
                  against {formatCount(total.prev12)} in the 12 months before.
                </p>
              </div>
              <p
                className="font-display text-5xl"
                style={{ color: directionColour(total.direction) }}
              >
                {total.change_pct !== null && total.change_pct > 0 ? "▲ " : "▼ "}
                {formatPct(total.change_pct)}
                <span className="ml-3 font-mono text-xs uppercase tracking-[0.18em]">
                  {directionText(total.direction)}
                </span>
              </p>
            </div>
          ) : null}

          <div className="grid gap-8 md:grid-cols-2">
            <Group title="Getting better" items={improving} colour={BLUE} />
            <Group title="Needs work" items={worsening} colour={RED} />
          </div>
          {steady.length > 0 ? (
            <div className="mt-8">
              <Group title="Holding steady" items={steady} colour={SILVER} />
            </div>
          ) : null}

          <div className="card mt-8 p-6 text-sm leading-relaxed text-muted">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-silver">
              Source and method
            </p>
            <p className="mt-3">
              Data: {crime.source.name}, dataset “{crime.source.dataset}”, published
              under the {crime.source.licence}. Collected{" "}
              {crime.source.retrieved_utc.slice(0, 10)}.{" "}
              <a
                href={crime.source.dataset_page}
                target="_blank"
                rel="noreferrer"
                className="text-silver underline"
              >
                View the source dataset
              </a>
              .
            </p>
            <p className="mt-3">
              These are police-recorded crimes, so they reflect what is reported and
              what police record, not every crime that happens. The Met changed its
              recording system in February 2024, so comparisons across that date
              need care. Figures cover the Met’s 32 borough units; the City of
              London is policed separately and is not included. Rows labelled
              “Aviation Policing” and “Unknown” are left out.
            </p>
          </div>
        </section>

        <section id="scorecard" className="py-14">
          <SectionLabel number="03" text="More indicators" />
          <div className="mt-8 mb-8 flex items-end justify-between">
            <h2 className="font-display text-4xl md:text-5xl">The London scorecard</h2>
            <SampleTag />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherIndicators.map((s) => (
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
          <SectionLabel number="04" text="What London is talking about" />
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
          <SectionLabel number="05" text="Sentiment" />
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
          <SectionLabel number="06" text="News feed" />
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
          <SectionLabel number="07" text="Good news and progress" />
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
          <p>Built by Flsilabs. Data sources and methods are published beside each figure.</p>
          <p className="font-mono text-xs uppercase tracking-[0.18em]">
            Preview build · only sections marked Live use real data
          </p>
        </div>
      </footer>
    </div>
  );
}
