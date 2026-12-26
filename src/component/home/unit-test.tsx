import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

vi.mock("@sharadox/micael-pires-web-application/component/floating-logo", () => ({
  FloatingLogo: ({ label, drawings }: { label: string; drawings: Record<string, string> }) => (
    <div data-testid="logo" data-label={label} data-corners={Object.keys(drawings).join()} />
  ),
}));
const { Home } = await import("@sharadox/micael-pires-web-application/component/home");

afterEach(cleanup);

test("the floating logo and, for readers and search engines, the name as the heading and the description", () => {
  render(<Home locale="en" />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Micael Pires");
  expect(document.body.textContent).toContain("founder of Sharadox");
  const logo = screen.getByTestId("logo");
  expect(logo.dataset.label).toBe("Micael Pires");
  expect(logo.dataset.corners).toBe("square,rounded,circle");
});

test("sits in Sharadox's grid frame like every page: the section's side rails, its own height and no padding", () => {
  const { container } = render(<Home locale="pt" />);
  const section = container.querySelector("section")!;
  // Sharadox's Section draws the top line that meets the rails; the rails themselves are its stylesheet's.
  expect(section.querySelector(":scope > span[aria-hidden]")).toBeTruthy();
  expect(section.className).toMatch(/section/);
  expect(section.className).not.toMatch(/padded/);
});

test("draws sharadox.com's hero blueprint behind the logo: the dashed guides and the light running along them", () => {
  const { container } = render(<Home locale="en" />);
  const section = container.querySelector("section")!;
  const guide = section.querySelector(":scope > div[aria-hidden]")!;
  expect(guide.className).toMatch(/guide/);
  expect(guide.querySelectorAll("span[class*='column']")).toHaveLength(5);
  expect(guide.querySelectorAll("span[class*='row']")).toHaveLength(3);
  expect(guide.querySelectorAll("span[class*='beam']")).toHaveLength(4);
  // The logo comes after it, so it is drawn on top.
  expect(guide.compareDocumentPosition(screen.getByTestId("logo")) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});
