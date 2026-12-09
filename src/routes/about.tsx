import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNav } from "../axxel/SiteNav";
import portrait from "../assets/brandon-chang-portrait.asset.json";

const description = "Meet Brandon Chang, the founder behind AXXEL, a student-run platform supporting student founders through funding, mentorship, and education.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About AXXEL — Meet Brandon Chang" },
      { name: "description", content: description },
      { property: "og:title", content: "About AXXEL — Meet Brandon Chang" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: portrait.url },
      { name: "twitter:image", content: portrait.url },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="about-route">
      <SiteNav active="about" />
      <main className="page active about-page">
        <header className="founder-header">
          <div className="hero-eyebrow">About us</div>
          <h1>AXXEL<span>.</span></h1>
          <p>Student founders. Real possibilities.</p>
        </header>

        <section className="founder-section" aria-labelledby="founder-name">
          <figure className="founder-photo">
            <img src={portrait.url} alt="Brandon Chang, founder of AXXEL" width={392} height={392} />
            <figcaption>Built by a student. For students.</figcaption>
          </figure>
          <div className="founder-content">
            <div className="founder-eyebrow">Who's behind this</div>
            <h2 id="founder-name">Brandon Chang</h2>
            <p className="founder-role">Founder · 11th Grade, Seoul International School</p>
            <div className="founder-bio">
              <p>
                Hi, I'm Brandon Chang, an 11th grader at Seoul International School.
                I run AXXEL, a student-run micro VC platform that connects student founders
                with funding, mentorship, and practical startup education.
              </p>
              <p>
                <strong>Intent:</strong> AXXEL aims to make entrepreneurship more accessible
                to students. By bringing funding opportunities, learning resources, and
                guidance together, we help young founders take their ideas beyond the classroom.
              </p>
              <p>
                <strong>Goal:</strong> My goal is to give student founders the support and
                confidence to turn real problems into real ventures — and to build a community
                where being a student is a starting point, not a barrier.
              </p>
            </div>
          </div>
        </section>

        <div className="cta-section">
          <h2 className="cta-title">Your idea. The next step.</h2>
          <p className="cta-sub">Explore AXXEL's program and funding opportunities.</p>
          <Link to="/" search={{ p: "program" }} className="btn-primary">
            See Program &amp; Funding <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <footer>
          <div className="footer-logo">AXXEL</div>
          <div className="footer-copy">© 2026 AXXEL. Student Venture Capital.</div>
        </footer>
      </main>
    </div>
  );
}
