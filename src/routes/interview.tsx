import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { SiteNav } from "../axxel/SiteNav";
import { INTERVIEWS, thumbnailFor, type Theme, type Video } from "../axxel/videos";

const title = "Founder Interviews — Startup Stories for Student Founders | AXXEL";
const description =
  "Interviews and talks with founders — several who started as teenagers — in English and Korean, picked for high school and university founders.";

export const Route = createFileRoute("/interview")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Interview,
});

const FILTERS: { key: Theme | "all"; label: string; blurb: string }[] = [
  { key: "all", label: "All", blurb: "Every interview." },
  {
    key: "school",
    label: "Started in school",
    blurb: "Founders who started while still in high school or university.",
  },
  {
    key: "failure",
    label: "Failure & persistence",
    blurb: "Failed products, rejected pitches, and what kept them going.",
  },
  {
    key: "vision",
    label: "Mindset & vision",
    blurb: "How great founders think — about big goals, risk and starting before you feel ready.",
  },
];

const LISTEN_FOR = [
  {
    title: "Where did the idea come from?",
    body: "Almost every founder here started from a problem they cared about themselves — insects, yearbooks, payments. Write down theirs, then yours.",
  },
  {
    title: "Who were the first ten users?",
    body: "Listen for how they found them by hand. That part is never automatic, and it's the part you can copy tomorrow.",
  },
  {
    title: "What failed first?",
    body: "Toss took nine attempts. Note what each founder got wrong and how quickly they noticed.",
  },
  {
    title: "How did they handle school?",
    body: "The teen founders talk openly about balancing classes, parents and a company. Their answers differ — pick the one that fits you.",
  },
];

const THEME_LABEL: Record<Theme, string> = {
  school: "Started in school",
  failure: "Failure & persistence",
  vision: "Mindset & vision",
};

function InterviewCard({ v }: { v: Video }) {
  const thumb = thumbnailFor(v.url);
  return (
    <li className="iv-card" data-themes={(v.themes ?? []).join(" ")}>
      <a
        className="iv-thumb"
        href={v.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${v.audio ? "Listen to" : "Watch"} ${v.title} (opens in a new tab)`}
      >
        {thumb ? (
          <img src={thumb} alt="" loading="lazy" width={480} height={360} />
        ) : (
          <span className="iv-thumb-fallback">
            <span className="iv-thumb-source">{v.source.split(" · ")[0]}</span>
            <span className="iv-thumb-name">{v.speaker.split(",")[0]}</span>
          </span>
        )}
        <span className="iv-play" aria-hidden="true">
          {v.audio ? "♪" : "▶"}
        </span>
        <span className="iv-len">{v.length}</span>
      </a>
      <div className="iv-body">
        <div className="iv-tags">
          {v.themes?.map((t) => (
            <span key={t} className="iv-tag">
              {THEME_LABEL[t]}
            </span>
          ))}
          {v.lang === "KO" && <span className="iv-tag iv-tag-muted">한국어</span>}
          {v.audio && <span className="iv-tag iv-tag-muted">Audio</span>}
        </div>
        <h3 className="iv-title">
          <a href={v.url} target="_blank" rel="noopener noreferrer">
            {v.title}
          </a>
        </h3>
        <div className="vl-item-by">
          {v.speaker} · {v.source}
        </div>
        <p className="iv-desc">{v.description}</p>
      </div>
    </li>
  );
}

function Interview() {
  const [filter, setFilter] = useState<Theme | "all">("all");
  const shown =
    filter === "all" ? INTERVIEWS : INTERVIEWS.filter((v) => v.themes?.includes(filter));
  const blurb = FILTERS.find((f) => f.key === filter)?.blurb;
  const schoolCount = INTERVIEWS.filter((v) => v.themes?.includes("school")).length;

  return (
    <div className="sub-route">
      <SiteNav active="interview" />
      <main className="page active vl-page interview-page">
        <header className="founder-header">
          <div className="hero-eyebrow">Interviews</div>
          <h1>
            Hear it from
            <br />
            founders<span>.</span>
          </h1>
          <p>Real stories — several from people who started in high school.</p>
          <div className="vl-meta">
            <span>{INTERVIEWS.length} interviews</span>
            <span>{schoolCount} started in school</span>
            <span>English &amp; Korean</span>
          </div>
        </header>

        <section className="section vl-library" id="library" aria-labelledby="iv-list-title">
          <div className="section-label">Watch &amp; listen</div>
          <h2 className="section-title" id="iv-list-title">
            How they actually
            <br />
            got started.
          </h2>
          <div className="filter-bar vl-filter" role="tablist" aria-label="Filter interviews">
            {FILTERS.map((f) => {
              const count =
                f.key === "all"
                  ? INTERVIEWS.length
                  : INTERVIEWS.filter((v) => v.themes?.includes(f.key as Theme)).length;
              return (
                <button
                  key={f.key}
                  data-key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.key}
                  className={"filter-btn" + (filter === f.key ? " active" : "")}
                  onClick={() => setFilter(f.key)}
                >
                  {f.label} <span className="iv-count">{count}</span>
                </button>
              );
            })}
          </div>
          <p className="iv-blurb">{blurb}</p>
          <ul className="iv-grid">
            {shown.map((v) => (
              <InterviewCard key={v.id} v={v} />
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="iv-listen-title">
          <div className="section-label">What to listen for</div>
          <h2 className="section-title" id="iv-listen-title">
            Watch with four questions.
          </h2>
          <div className="si-tips">
            {LISTEN_FOR.map((q, i) => (
              <div className="si-tip" key={q.title}>
                <div className="si-tip-n">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <strong>{q.title}</strong>
                  {q.body}
                </div>
              </div>
            ))}
          </div>
          <p className="vl-more-links">
            Want the how-to behind the stories? The{" "}
            <Link to="/" search={{ p: "education" }}>
              Video Library on the Education page
            </Link>{" "}
            covers ideas, users, MVPs and pitching step by step.
          </p>
        </section>

        <div className="cta-section">
          <h2 className="cta-title">Your story starts here.</h2>
          <p className="cta-sub">AXXEL funds student founders. Your idea can be next.</p>
          <Link to="/" search={{ p: "program" }} className="btn-primary">
            See Program &amp; Funding
          </Link>
        </div>
        <footer>
          <div className="footer-logo">AXXEL</div>
          <div className="footer-copy">
            © 2026 AXXEL. Interviews belong to their creators and open on their sites.
          </div>
        </footer>
      </main>
    </div>
  );
}
