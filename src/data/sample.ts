// ALL FIGURES IN THIS FILE ARE PLACEHOLDERS FOR DESIGN ONLY.
// Later this file will be replaced by real data from the collectors.

export type Tone = "good" | "bad";

export const scorecard: { label: string; value: string; note: string; tone: Tone }[] = [
  { label: "Street robbery", value: "−4%", note: "vs last year", tone: "good" },
  { label: "Phone theft", value: "+9%", note: "vs last year", tone: "bad" },
  { label: "Average rent", value: "+6%", note: "vs last year", tone: "bad" },
  { label: "New homes started", value: "41%", note: "of annual target", tone: "bad" },
  { label: "Tube reliability", value: "94%", note: "services on time", tone: "good" },
  { label: "Air quality (NO₂)", value: "−8%", note: "vs last year", tone: "good" },
  { label: "Employment", value: "76%", note: "of working-age adults", tone: "good" },
  { label: "A&E 4-hour waits", value: "71%", note: "seen within target", tone: "bad" },
];

export const attention: { name: string; score: number; check: string }[] = [
  { name: "Safety and policing", score: 92, check: "Robbery down, phone theft up" },
  { name: "Housing and rents", score: 88, check: "Rents up, new homes behind target" },
  { name: "Cost of living", score: 81, check: "Prices still rising faster than wages" },
  { name: "Transport", score: 74, check: "Reliability steady, fares up" },
  { name: "Health and the NHS", score: 66, check: "A&E waits above target" },
  { name: "Air and environment", score: 52, check: "Nitrogen dioxide falling" },
  { name: "Jobs and AI", score: 47, check: "Tech hiring up on last year" },
  { name: "Business and high streets", score: 39, check: "Openings and closures roughly level" },
];

// Average sentiment of news headlines per topic, from -1 (very negative) to +1 (very positive).
export const sentimentTopics: { name: string; score: number; headlines: number }[] = [
  { name: "Housing and rents", score: -0.52, headlines: 210 },
  { name: "Cost of living", score: -0.48, headlines: 180 },
  { name: "Safety and policing", score: -0.41, headlines: 120 },
  { name: "Health and the NHS", score: -0.33, headlines: 95 },
  { name: "Local services", score: -0.21, headlines: 80 },
  { name: "Transport", score: -0.18, headlines: 150 },
  { name: "Business and high streets", score: -0.08, headlines: 70 },
  { name: "Air and environment", score: -0.05, headlines: 60 },
  { name: "Education", score: 0.03, headlines: 55 },
  { name: "Jobs and AI", score: 0.22, headlines: 110 },
];

export const headlines: { topic: string; title: string; source: string; score: number }[] = [
  {
    topic: "Housing and rents",
    title: "Sample headline: rents keep rising in an outer London borough",
    source: "Sample source",
    score: -0.55,
  },
  {
    topic: "Safety and policing",
    title: "Sample headline: a borough reports a fall in street theft",
    source: "Sample source",
    score: 0.31,
  },
  {
    topic: "Transport",
    title: "Sample headline: weekend line closures planned for engineering work",
    source: "Sample source",
    score: -0.12,
  },
  {
    topic: "Jobs and AI",
    title: "Sample headline: a London AI lab announces new funding",
    source: "Sample source",
    score: 0.64,
  },
  {
    topic: "Health and the NHS",
    title: "Sample headline: emergency department waits above target",
    source: "Sample source",
    score: -0.47,
  },
  {
    topic: "Air and environment",
    title: "Sample headline: air quality readings improve at a busy junction",
    source: "Sample source",
    score: 0.28,
  },
];

export const goodNews: { tag: string; title: string; why: string }[] = [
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
