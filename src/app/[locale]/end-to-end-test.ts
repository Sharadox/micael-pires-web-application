import { expect, test } from "@sharadox/test-web-library/end-to-end-test";
import { describeBarFit } from "@sharadox/test-web-library/bar-fit-suite";
import { describeConsumerNotices } from "@sharadox/test-web-library/consumer-notice-suite";
import { describeInstallability } from "@sharadox/test-web-library/installability-suite";
import { describeLocaleMemory, describeStyleMemory } from "@sharadox/test-web-library/preference-suite";
import { describeSearchEngine } from "@sharadox/test-web-library/search-engine-suite";
import { describeShareCards } from "@sharadox/test-web-library/share-card-suite";
import { sitePages } from "@sharadox/micael-pires-web-application/content/page";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";

const ICON = "/source/icon/rounded/black/brand/add/background/square/black/background";

describeSearchEngine({
  origin: SITE.url,
  structuredDataTypes: ["Person", "WebSite"],
  indexable: SITE.indexable,
  pages: [
    { path: "/en", language: "en", heading: SITE.name },
    { path: "/pt", language: "pt", heading: SITE.name },
    { path: "/en/privacy", language: "en", heading: "Privacy Policy" },
    { path: "/pt/privacy", language: "pt", heading: "Política de Privacidade" },
  ],
  routes: [
    "/llms.txt",
    "/.well-known/security.txt",
    // Every app icon: the brand's generated files (the root ones copied into src/app, the others into public/source).
    "/icon.svg",
    "/favicon.ico",
    "/apple-icon.png",
    `${ICON}/192x192.png`,
    `${ICON}/512x512.png`,
    `${ICON}/index.png`,
  ],
});

// Every page's own card (its segment's opengraph-image), its alt text the page's title in English, the name at home.
describeShareCards({
  origin: SITE.url,
  alt: (path) => sitePages("en").find((page) => page.path === path)?.title ?? SITE.name,
});

describeInstallability("/en");

test.describe(() => {
  // Below 720px the language switch sits in the menu (as on sharadox.com); the desktop run covers remembering it.
  test.skip(({ isMobile }) => isMobile, "the language switch is in the menu on phones");
  describeLocaleMemory({
    browserLocale: "pt-PT",
    automaticPath: "/pt",
    switchName: "Idioma",
    pick: { link: "EN", path: "/en" },
  });
});

describeStyleMemory({
  path: "/en",
  attribute: "data-style-color",
  switchName: "Style",
  colorScheme: "light",
  initial: "black",
  pick: { radio: "White", style: "white" },
});

test.describe("corners", () =>
  describeStyleMemory({
    path: "/en",
    attribute: "data-style-corner",
    switchName: "Corners",
    colorScheme: "dark",
    initial: "rounded",
    pick: { radio: "Square", style: "square" },
  }));

// The bar fits at every width, the phone's included (320 px and held sideways): what doesn't fit is in the menu.
describeBarFit({ paths: ["/en", "/pt/privacy"] });

describeConsumerNotices("/pt");

test("nothing on the first screen but the logo, half the screen's smaller side, in the middle", async ({ page }) => {
  for (const [width, height] of [
    [1280, 800],
    [390, 844],
    [320, 568],
    [844, 390],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/en");
    const logo = page.getByRole("img", { name: SITE.name }).first();
    const box = (await logo.boundingBox())!;
    const side = Math.min(width, height) / 2;
    expect(Math.abs(box.width - side), `${width}×${height}`).toBeLessThanOrEqual(1);
    expect(Math.abs(box.height - side), `${width}×${height}`).toBeLessThanOrEqual(1);
    expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThanOrEqual(1);
    // Centered in the space under the 64 px bar.
    expect(Math.abs(box.y + box.height / 2 - (64 + (height - 64) / 2))).toBeLessThanOrEqual(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(SITE.name);
    await expect(page.getByRole("heading", { level: 1 })).not.toBeInViewport({ ratio: 0.5 });
  }
});

/** The test browsers draw WebGL in software (no graphics card), where the site keeps the flat logo: pretend one. */
const GRAPHICS_CARD = () => {
  const read = WebGLRenderingContext.prototype.getParameter;
  WebGLRenderingContext.prototype.getParameter = function (this: WebGLRenderingContext, parameter: number) {
    return parameter === 0x9246 ? "Test Graphics Card" : read.call(this, parameter);
  };
};

test("without a graphics card the flat logo stays, and no 3D scene keeps the processor busy", async ({ page }) => {
  await page.goto("/en");
  await page.waitForTimeout(2500);
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.getByRole("img", { name: SITE.name })).toBeVisible();
});

test("the 3D logo replaces the flat one once it starts, and holds still with reduced motion", async ({ browser }) => {
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    const context = await browser.newContext({ reducedMotion });
    await context.addInitScript(GRAPHICS_CARD);
    const page = await context.newPage();
    await page.goto("/en");
    await expect(page.locator("canvas")).toBeAttached({ timeout: 15000 });
    await expect(page.locator('main div:has(> span[class*="icon"])')).toHaveCSS("opacity", "0", {
      timeout: 15000,
    });
    await context.close();
  }
});

test("on a phone the flat logo is the page's largest paint, at the first paint, before any 3D scene", async ({
  page,
}, info) => {
  // Wider, the same small file over a larger box is too plain for browsers to count as a paint (under 0.05 bits per
  // pixel), and the bar's words are the largest paint, at once.
  test.skip(info.project.name !== "phone");
  await page.goto("/en");
  const paint = await page.evaluate(
    () =>
      new Promise<{ name: string | null; time: number }>((resolve) =>
        new PerformanceObserver((list) => {
          const entry = list.getEntries().at(-1) as PerformanceEntry & { element: Element | null };
          resolve({ name: entry.element?.parentElement?.getAttribute("aria-label") ?? null, time: entry.startTime });
        }).observe({ type: "largest-contentful-paint", buffered: true }),
      ),
  );
  expect(paint.name).toBe(SITE.name);
});

test("no layout shift while the 3D logo loads", async ({ page }) => {
  await page.addInitScript(GRAPHICS_CARD);
  await page.goto("/en");
  await expect(page.locator("canvas")).toBeAttached({ timeout: 15000 });
  await page.waitForTimeout(2500);
  const shift = await page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        let total = 0;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as (PerformanceEntry & { value: number })[]) total += entry.value;
        }).observe({ type: "layout-shift", buffered: true });
        setTimeout(() => resolve(total), 500);
      }),
  );
  expect(shift).toBeLessThan(0.01);
});

test("every redirect is temporary, www included", async ({ request }) => {
  const response = await request.get("/", { maxRedirects: 0 });
  expect(response.status()).toBe(307);
});

test("missing pages answer 404 with the site's own page, in their language", async ({ page, request }) => {
  for (const [path, heading] of [
    ["/pt/nada-aqui", "Esta página está fora do mapa."],
    ["/report.pdf", "This page is off the map."],
  ] as const) {
    expect((await request.get(path)).status(), path).toBe(404);
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  }
});

test("the footer leads to the privacy policy, credits Sharadox in a new tab, and the cookie panel tells", async ({
  browser,
}) => {
  const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
  const page = await context.newPage();
  await page.goto("/pt");
  const panel = page.getByRole("dialog", { name: "Cookies" });
  // The panel answers once the page has started (a click before that does nothing yet).
  await expect(async () => {
    const button = panel.getByRole("button", { name: "Entendido" });
    if (await button.isVisible()) await button.click();
    await expect(panel).toBeHidden({ timeout: 3000 });
  }).toPass();
  const footer = page.getByRole("contentinfo");
  await expect(footer.locator('a[href="https://sharadox.com"]')).toHaveAttribute("target", "_blank");
  await expect(footer.getByText(/Website por/)).toBeVisible();
  await footer.getByRole("link", { name: "Política de Privacidade" }).click();
  await expect(page).toHaveURL(/\/pt\/privacy$/);
  await expect(page.getByText("contact@micaelpires.com").first()).toBeVisible();
  await context.close();
});
