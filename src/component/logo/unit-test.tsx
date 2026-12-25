import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Logo } from "@sharadox/micael-pires-web-application/component/logo";

afterEach(cleanup);

test("links home with the name, drawing the logotype in every corner style (CSS shows the chosen one)", () => {
  render(<Logo locale="pt" />);
  const link = screen.getByRole("link", { name: "Micael Pires" });
  expect(link.getAttribute("href")).toBe("/pt");
  const drawings = link.querySelectorAll("svg");
  expect(drawings).toHaveLength(3);
  for (const drawing of drawings) {
    expect(drawing.getAttribute("fill")).toBe("currentColor");
    expect(drawing.getAttribute("aria-hidden")).toBe("true");
  }
});
