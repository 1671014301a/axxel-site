import { createFileRoute } from "@tanstack/react-router";
import { memo, useEffect, useState } from "react";
import { createPortal } from "react-dom";

import bodyHtml from "../axxel/body.html?raw";
import { SiteNav, sectionFromSearch, type Section } from "../axxel/SiteNav";
import { VideoLibrary } from "../axxel/VideoLibrary";

export const Route = createFileRoute("/")({
  // ?p=<section> picks which page body is shown, so the nav works from any route.
  validateSearch: (search: Record<string, unknown>): { p?: Section | undefined } => ({
    p: sectionFromSearch(search["p"]),
  }),
  head: () => ({
    meta: [
      { title: "AXXEL — Student Venture Capital" },
      {
        name: "description",
        content: "AXXEL backs student founders with education, programs and funding.",
      },
      { property: "og:title", content: "AXXEL — Student Venture Capital" },
      {
        property: "og:description",
        content: "AXXEL backs student founders with education, programs and funding.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Memoized so state changes in Index never re-render (and reset) the static page HTML,
// which would detach the #education-library slot the video library is portaled into.
const StaticBody = memo(function StaticBody() {
  return <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />;
});

function Index() {
  const { p } = Route.useSearch();
  const active = p ?? "home";
  // The Education section comes from body.html; the video library is React, so it renders
  // into the empty #education-library slot inside that section once the HTML is on the page.
  const [librarySlot, setLibrarySlot] = useState<HTMLElement | null>(null);
  useEffect(() => setLibrarySlot(document.getElementById("education-library")), []);

  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;

    const initReveal = () =>
      document.querySelectorAll(".page.active .reveal").forEach((r) => r.classList.add("visible"));

    const activate = (page: string) => {
      document.querySelectorAll(".page").forEach((pg) => pg.classList.remove("active"));
      document.querySelectorAll(".nav-links a").forEach((a) => a.classList.remove("active"));
      document.getElementById("page-" + page)?.classList.add("active");
      document.getElementById("nav-" + page)?.classList.add("active");
      window.scrollTo(0, 0);
      setTimeout(initReveal, 100);
    };

    w["showPage"] = activate;
    w["filterPortfolio"] = (cat: string, btn: HTMLElement) => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll<HTMLElement>(".portfolio-card").forEach((card) => {
        card.style.display = cat === "all" || card.dataset["cat"] === cat ? "block" : "none";
      });
    };

    activate(active);

    const stop = (e: Event) => {
      const a = (e.target as HTMLElement).closest('a[href="#"]');
      if (a) e.preventDefault();
    };
    document.addEventListener("click", stop);
    return () => document.removeEventListener("click", stop);
  }, [active]);

  return (
    <>
      <SiteNav active={active} />
      <StaticBody />
      {librarySlot && createPortal(<VideoLibrary />, librarySlot)}
    </>
  );
}
