import { useState } from "react";

import { PATHS, TOPICS, VIDEOS, type Topic, type Video } from "./videos";

type Filter = Topic | "all";

const byId = new Map(VIDEOS.map((v) => [v.id, v]));
const topicLabel = new Map(TOPICS.map((t) => [t.key, t.label]));

/** One row of a video list: number, topic, title, source, description, level and link. */
export function VideoRow({ v, n, tag }: { v: Video; n: number; tag?: string }) {
  return (
    <li className="vl-item" id={v.id} data-themes={v.themes?.join(" ")}>
      <div className="curriculum-num">{String(n).padStart(2, "0")}</div>
      <div className="vl-item-body">
        <div className="vl-item-topic">
          {tag ?? topicLabel.get(v.topic)}
          {v.lang === "KO" && <span className="vl-lang">한국어</span>}
          {v.teen && <span className="vl-lang">Started in school</span>}
          {v.audio && <span className="vl-lang">Audio</span>}
        </div>
        <h3 className="vl-item-title">
          <a href={v.url} target="_blank" rel="noopener noreferrer">
            {v.title}
          </a>
          <span className="vl-item-length"> — {v.length}</span>
        </h3>
        <div className="vl-item-by">
          {v.speaker} · {v.source}
        </div>
        <p className="vl-item-desc">{v.description}</p>
      </div>
      <div className="vl-item-side">
        <div className="curriculum-badge">{v.level}</div>
        <a
          className="info-card-link"
          href={v.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${v.audio ? "Listen to" : "Watch"} ${v.title} (opens in a new tab)`}
        >
          {v.audio ? "Listen ↗" : "Watch ↗"}
        </a>
      </div>
    </li>
  );
}

/** The curated video library shown at the bottom of the Education page. */
export function VideoLibrary() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? VIDEOS : VIDEOS.filter((v) => v.topic === filter);

  const pickTopic = (key: Filter) => {
    setFilter(key);
    document.getElementById("library")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="vl-page">
      <section className="section vl-intro" aria-labelledby="vl-title">
        <div className="section-label">Video Library</div>
        <h2 className="section-title" id="vl-title">
          Learn from people
          <br />
          who built it.
        </h2>
        <div className="vl-meta">
          <span>{VIDEOS.length} picks</span>
          <span>All free</span>
          <span>Updated December 2026</span>
        </div>
        <div className="vl-intro-cols">
          <p>
            There are thousands of hours of startup advice online, and most of it is written for
            people who already have a company, a salary and investors. You need the twenty or so
            talks that change how you think about problems, users and money — in the order that
            matches where you are.
          </p>
          <p>
            Every pick is free, comes from a founder, investor or educator with a real track record,
            and makes sense to someone still in school. Most are under 30 minutes, and TED and
            YouTube talks have subtitles in many languages, including Korean.
          </p>
        </div>
      </section>

      <section className="section vl-topics" aria-labelledby="vl-topics-title">
        <div className="section-label">What you'll learn</div>
        <h2 className="section-title" id="vl-topics-title">
          Six topics.
          <br />
          One founder's toolkit.
        </h2>
        <div className="vl-topic-grid">
          {TOPICS.map((t, i) => {
            const count = VIDEOS.filter((v) => v.topic === t.key).length;
            return (
              <button
                key={t.key}
                type="button"
                className="vl-topic"
                onClick={() => pickTopic(t.key)}
              >
                <span className="vl-topic-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="vl-topic-name">{t.label}</span>
                <span className="vl-topic-blurb">{t.blurb}</span>
                <span className="vl-topic-count">
                  {count} {count === 1 ? "pick" : "picks"} →
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="section vl-paths" aria-labelledby="vl-paths-title">
        <div className="section-label">Learning paths</div>
        <h2 className="section-title" id="vl-paths-title">
          Not sure where
          <br />
          to start? Follow a path.
        </h2>
        <p className="section-body">
          Pick the stage that sounds like you and watch the four videos in order. Each path takes an
          afternoon or two.
        </p>
        <div className="vl-path-grid">
          {PATHS.map((path) => (
            <div className="vl-path" key={path.name}>
              <div className="curriculum-badge">{path.level}</div>
              <h3 className="vl-path-name">{path.name}</h3>
              <p className="vl-path-summary">{path.summary}</p>
              <ol className="vl-path-list">
                {path.ids.map((id) => {
                  const v = byId.get(id);
                  if (!v) return null;
                  return (
                    <li key={id}>
                      <a href={v.url} target="_blank" rel="noopener noreferrer">
                        {v.title}
                      </a>
                      <span>{v.length}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="section vl-library" id="library" aria-labelledby="vl-library-title">
        <div className="section-label">The library</div>
        <h2 className="section-title" id="vl-library-title">
          {VIDEOS.length} videos &amp; courses
        </h2>

        <div className="filter-bar vl-filter" role="tablist" aria-label="Filter by topic">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            className={"filter-btn" + (filter === "all" ? " active" : "")}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          {TOPICS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={filter === t.key}
              className={"filter-btn" + (filter === t.key ? " active" : "")}
              onClick={() => setFilter(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <ul className="vl-list">
          {shown.map((v, i) => (
            <VideoRow key={v.id} v={v} n={i + 1} />
          ))}
        </ul>
      </section>
    </div>
  );
}
