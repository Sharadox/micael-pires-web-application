// @vitest-environment node
import { expect, test, vi } from "vitest";

const renderShareImage = vi.fn(async (options: unknown) => options);
vi.mock("@sharadox/sharadox-web-library/component/share-image", () => ({ renderShareImage }));
const { renderMicaelPiresShareImage } = await import("@sharadox/micael-pires-web-application/utility/share-card");
const { pageShareCard } = await import("@sharadox/micael-pires-web-application/utility/page-share-card");

test("Sharadox's card on plain black, with the Micael Pires logotype and name, and the site's address", async () => {
  const options = (await renderMicaelPiresShareImage({ locale: "en", width: 1200, height: 630 })) as unknown as {
    logo: { src: string; width: number; height: number };
    headline: string[];
    background: boolean;
    site: string;
  };
  expect(options).toMatchObject({ headline: ["Micael Pires"], background: false, site: "micaelpires.com" });
  expect(options.logo.height).toBe(36);
  expect(options.logo.width).toBeGreaterThan(150);
  expect(Buffer.from(options.logo.src.split(",")[1]!, "base64").toString()).toContain("<svg");
});

test("each page's card: the home page named by its alt, the privacy policy by its title", async () => {
  expect(pageShareCard("", "Micael Pires").alt).toBe("Micael Pires");
  const privacy = pageShareCard("/privacy");
  expect(privacy.alt).toBe("Privacy Policy");
  expect(await privacy.generateStaticParams()).toEqual([{ locale: "en" }, { locale: "pt" }]);
});
