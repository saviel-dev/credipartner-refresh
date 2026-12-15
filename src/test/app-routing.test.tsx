import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches a page for /referral-program instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/referral-program");

    expect(matches.at(-1)?.routeId).toBe("/referral-program");
  });

  it("matches a page for /how-we-estimate-potential-earnings instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/how-we-estimate-potential-earnings");

    expect(matches.at(-1)?.routeId).toBe("/how-we-estimate-potential-earnings");
  });

  it("matches a page for /support instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/support");

    expect(matches.at(-1)?.routeId).toBe("/support");
  });

  it("matches a page for /ftc-disclosures instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/ftc-disclosures");

    expect(matches.at(-1)?.routeId).toBe("/ftc-disclosures");
  });

  it("matches a page for /privacy-policy instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/privacy-policy");

    expect(matches.at(-1)?.routeId).toBe("/privacy-policy");
  });

  it("matches a page for /dispute-resolution instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/dispute-resolution");

    expect(matches.at(-1)?.routeId).toBe("/dispute-resolution");
  });

  it("matches a page for /terms-of-use instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/terms-of-use");

    expect(matches.at(-1)?.routeId).toBe("/terms-of-use");
  });

  it("matches a page for /quick-credit-verification instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/quick-credit-verification");

    expect(matches.at(-1)?.routeId).toBe("/quick-credit-verification");
  });
});
