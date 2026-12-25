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
