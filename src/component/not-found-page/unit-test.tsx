// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";

const pathname = vi.fn<() => string | null>(() => "/pt/nada");
vi.mock("next/navigation", () => ({ usePathname: () => pathname(), useRouter: () => ({ push: () => {} }) }));
const { NotFoundPage } = await import("@sharadox/micael-pires-web-application/component/not-found-page");

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

test("speaks the language of the address and keeps the rest of it in the language switch", () => {
  render(<NotFoundPage />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Esta página não está aqui.");
  expect(screen.getByRole("link", { name: "EN" }).getAttribute("href")).toBe("/en/nada");
});

test.each([
  ["/somewhere/else", "/en"],
  ["/pt", "/en"],
])("falls back to the default language and the home page (%s)", (path, english) => {
  render(<NotFoundPage path={path} />);
  expect(screen.getByRole("link", { name: "EN" }).getAttribute("href")).toBe(english);
});

test("works before the address is known", () => {
  pathname.mockReturnValueOnce(null);
  render(<NotFoundPage />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("This page isn't here.");
});
