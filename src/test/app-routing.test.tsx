import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { sectionFromSearch } from "@/axxel/SiteNav";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it("matches a page for / instead of falling back to not found", () => {
    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches a page for /about instead of falling back to not found", () => {
    const matches = router.matchRoutes("/about");

    expect(matches.at(-1)?.routeId).toBe("/about");
  });

  it("matches a page for /interview instead of falling back to not found", () => {
    const matches = router.matchRoutes("/interview");

    expect(matches.at(-1)?.routeId).toBe("/interview");
  });

  it("shows the section named in ?p and ignores anything unknown", () => {
    expect(sectionFromSearch("education")).toBe("education");
    expect(sectionFromSearch("not-a-section")).toBeUndefined();
    expect(sectionFromSearch(undefined)).toBeUndefined();
  });
});
