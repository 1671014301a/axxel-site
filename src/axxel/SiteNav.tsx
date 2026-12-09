import { Link } from "@tanstack/react-router";

export const SECTIONS = ["home", "startup", "education", "program", "portfolio"] as const;

export type Section = (typeof SECTIONS)[number];

export type NavKey = Section | "about" | "interview";

/** Returns the section a URL query value points at, or undefined for anything unknown. */
export function sectionFromSearch(value: unknown): Section | undefined {
  return typeof value === "string" && (SECTIONS as readonly string[]).includes(value)
    ? (value as Section)
    : undefined;
}

function navClass(active: NavKey, key: NavKey) {
  return active === key ? "active" : undefined;
}

export function SiteNav({ active }: { active: NavKey }) {
  return (
    <nav>
      <Link to="/" search={{ p: "home" }} className="logo">
        AX<span>X</span>EL
      </Link>
      <ul className="nav-links">
        <li>
          <Link to="/" search={{ p: "home" }} id="nav-home" className={navClass(active, "home")}>
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/"
            search={{ p: "startup" }}
            id="nav-startup"
            className={navClass(active, "startup")}
          >
            Startup Info
          </Link>
        </li>
        <li>
          <Link
            to="/"
            search={{ p: "education" }}
            id="nav-education"
            className={navClass(active, "education")}
          >
            Education
          </Link>
        </li>
        <li>
          {/* The router adds "active" itself for this path, so no className here. */}
          <Link to="/interview" id="nav-interview">
            Interviews
          </Link>
        </li>
        <li>
          <Link
            to="/"
            search={{ p: "program" }}
            id="nav-program"
            className={navClass(active, "program")}
          >
            Program &amp; Funding
          </Link>
        </li>
        <li>
          {/* The router adds "active" itself for this path, so no className here. */}
          <Link to="/about" id="nav-about">
            About
          </Link>
        </li>
      </ul>
      <Link to="/" search={{ p: "program" }} className="nav-cta">
        Apply Now
      </Link>
    </nav>
  );
}
