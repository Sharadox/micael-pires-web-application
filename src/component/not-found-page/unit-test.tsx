import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";

const address = vi.hoisted(() => ({ current: "/pt/nada" as string | null }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => {} }), usePathname: () => address.current }));
vi.mock("@sharadox/globe-web-library/globe", () => ({ Globe: () => <div data-testid="globe" /> }));
const { NotFoundPage } = await import("@sharadox/micael-pires-web-application/component/not-found-page");

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test("the 404 in the address's language, in micaelpires.com's frame", () => {
  render(<NotFoundPage />);
  expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
  // The logo in the bar and the footer both lead home in Portuguese.
  expect(screen.getAllByRole("link", { name: "Micael Pires" }).map((link) => link.getAttribute("href"))).toEqual([
    "/pt",
    "/pt",
  ]);
});

test("the given address, or the home page without one", () => {
  render(<NotFoundPage path="/en/missing" />);
  expect(screen.getAllByRole("link", { name: "Micael Pires" })[0]!.getAttribute("href")).toBe("/en");
  cleanup();
  address.current = null;
  render(<NotFoundPage />);
  expect(screen.getAllByRole("link", { name: "Micael Pires" })[0]!.getAttribute("href")).toMatch(/^\/(en|pt)$/);
});
