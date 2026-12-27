import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";

// The 3D scene itself is animation-web-library's (tested there): here, what the page hands it.
const scene = vi.hoisted(() => ({ properties: [] as Record<string, unknown>[] }));
const loaders = vi.hoisted(() => [] as (() => Promise<unknown>)[]);
vi.mock("next/dynamic", () => ({
  default: (loader: () => Promise<unknown>) => {
    loaders.push(loader);
    return function Scene(properties: Record<string, unknown>) {
      scene.properties.push(properties);
      return <div data-testid="scene" />;
    };
  },
}));
const preloaded = vi.hoisted(() => [] as unknown[][]);
vi.mock("react-dom", async (original) => ({
  ...(await original<typeof import("react-dom")>()),
  preload: (...parameters: unknown[]) => preloaded.push(parameters),
}));
const rendering = vi.hoisted(() => ({ software: false }));
vi.mock("@sharadox/micael-pires-web-application/utility/software-rendering", () => ({
  softwareRendering: () => rendering.software,
}));
const { FloatingLogo, MATERIAL } = await import("@sharadox/micael-pires-web-application/component/floating-logo");

const DRAWINGS = { square: "<svg>square</svg>", rounded: "<svg>rounded</svg>", circle: "<svg>circle</svg>" };
const last = () => scene.properties.at(-1)!;

beforeEach(() => {
  scene.properties.length = 0;
  installBrowserEnvironment();
  vi.useFakeTimers();
});
afterEach(() => {
  rendering.software = false;
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.styleCorner;
  delete document.documentElement.dataset.styleColor;
  localStorage.clear();
});

test("shows the flat icon at once, named, and the 3D scene only once the browser is idle", async () => {
  const { container } = render(<FloatingLogo drawings={DRAWINGS} label="Micael Pires" />);
  // An image from the first paint (a CSS image, not inline SVG): the page's largest paint, as nothing else on the
  // first screen is text or an image.
  expect(screen.getByRole("img", { name: "Micael Pires" }).querySelectorAll("svg")).toHaveLength(0);
  expect(screen.getByRole("img", { name: "Micael Pires" }).children).toHaveLength(1);
  expect(screen.queryByTestId("scene")).toBeNull();
  await act(async () => vi.advanceTimersByTime(250));
  expect(screen.getByTestId("scene")).toBeTruthy();
  expect(last()).toMatchObject({ svg: "<svg>rounded</svg>", label: "Micael Pires", entrance: "fade" });
  expect(last().material).toEqual(MATERIAL.dark);
  // Once the 3D mark starts, the flat one fades out.
  const flat = screen.getByRole("img", { name: "Micael Pires" });
  expect(flat.className).not.toMatch(/hidden/);
  await act(async () => (last().onStart as () => void)());
  expect(flat.className).toMatch(/hidden/);
  expect(flat.getAttribute("aria-hidden")).toBe("true");
  expect(flat.getAttribute("role")).toBeNull();
  expect(container.firstElementChild).toBeTruthy();
});

test("sizes the mark to half the screen's smaller side, as a share of its box, and follows resizes", async () => {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ width: 1280, height: 656 } as DOMRect);
  vi.stubGlobal("innerWidth", 1280);
  vi.stubGlobal("innerHeight", 720);
  render(<FloatingLogo drawings={DRAWINGS} label="Micael Pires" />);
  await act(async () => vi.advanceTimersByTime(250));
  expect(last().fit).toBeCloseTo((0.5 * 720) / 656);
  vi.stubGlobal("innerWidth", 390);
  vi.stubGlobal("innerHeight", 844);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ width: 390, height: 780 } as DOMRect);
  await act(async () => window.dispatchEvent(new Event("resize")));
  expect(last().fit).toBeCloseTo(0.5);
});

test("an unmeasured box keeps the plain share", async () => {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ width: 0, height: 0 } as DOMRect);
  render(<FloatingLogo drawings={DRAWINGS} label="Micael Pires" />);
  await act(async () => vi.advanceTimersByTime(250));
  expect(last().fit).toBe(0.5);
});

test("draws the corner and color styles chosen: square in graphite on White", async () => {
  // The style script writes the styles in use on <html> before the page paints.
  document.documentElement.dataset.styleColor = "white";
  document.documentElement.dataset.styleCorner = "square";
  render(<FloatingLogo drawings={DRAWINGS} label="Micael Pires" />);
  await act(async () => vi.advanceTimersByTime(250));
  expect(last()).toMatchObject({ svg: "<svg>square</svg>", material: MATERIAL.light });
});

test("waits for the browser to be idle where it can tell, and stops waiting when it leaves", async () => {
  const cancel = vi.fn();
  vi.stubGlobal("requestIdleCallback", (callback: () => void) => (setTimeout(callback, 10), 7));
  vi.stubGlobal("cancelIdleCallback", cancel);
  const { unmount } = render(<FloatingLogo drawings={DRAWINGS} label="Micael Pires" />);
  await act(async () => vi.advanceTimersByTime(20));
  expect(screen.getByTestId("scene")).toBeTruthy();
  unmount();
  expect(cancel).toHaveBeenCalledWith(7);
});

test("loads animation-web-library's floating mark scene", async () => {
  vi.useRealTimers();
  expect(((await loaders[0]!()) as { default: unknown }).default).toBeTypeOf("function");
});

test("a style it doesn't know draws the rounded icon in silver", async () => {
  document.documentElement.dataset.styleColor = "sepia";
  document.documentElement.dataset.styleCorner = "octagon";
  render(<FloatingLogo drawings={DRAWINGS} label="Micael Pires" />);
  await act(async () => vi.advanceTimersByTime(250));
  expect(last()).toMatchObject({ svg: "<svg>rounded</svg>", material: MATERIAL.dark });
});

test("WebGL drawn on the processor keeps the flat icon: an animated scene would hold the page up", async () => {
  rendering.software = true;
  render(<FloatingLogo drawings={DRAWINGS} label="Micael Pires" />);
  await act(async () => vi.advanceTimersByTime(250));
  expect(screen.queryByTestId("scene")).toBeNull();
  expect(screen.getByRole("img", { name: "Micael Pires" })).toBeTruthy();
});

test("draws each corner and color style's flat icon from the brand's own files, all served by the site", async () => {
  const { readFileSync, existsSync } = await import("node:fs");
  const { compile } = await import("sass");
  const styles = compile(`${process.cwd()}/src/component/floating-logo/index.module.scss`).css;
  const assets = JSON.parse(readFileSync(`${process.cwd()}/brand-asset.json`, "utf8")) as {
    files: string[];
  };
  for (const corner of ["square", "rounded", "circle"])
    for (const color of ["black", "white"]) {
      const file = `icon/${corner}/${color}/brand/index.svg`;
      expect(styles).toContain(`/source/${file}`);
      expect(assets.files).toContain(file);
      expect(existsSync(`${process.cwd()}/public/source/${file}`)).toBe(true);
    }
});

test("asks for the first style's flat icon with the page, so the largest paint never waits for the stylesheet", () => {
  render(<FloatingLogo drawings={DRAWINGS} label="Micael Pires" />);
  expect(preloaded).toContainEqual([
    "/source/icon/rounded/black/brand/index.svg",
    { as: "image", fetchPriority: "high" },
  ]);
});
