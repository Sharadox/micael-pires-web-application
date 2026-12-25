import { expect, test } from "@sharadox/test-web-library/end-to-end-test";
import { SOCIAL_IMAGES } from "@sharadox/metadata-web-library/social-image";
import { describeConsumerNotices } from "@sharadox/test-web-library/consumer-notice-suite";
import { describeInstallability } from "@sharadox/test-web-library/installability-suite";
import { describeLocaleMemory } from "@sharadox/test-web-library/preference-suite";
import { describeSearchEngine } from "@sharadox/test-web-library/search-engine-suite";
import { describeSocialImages } from "@sharadox/test-web-library/social-image-suite";
import { LOCALES } from "@sharadox/template-client-web-library/content/locale";
import { SITE } from "@sharadox/template-client-web-library/content/site";

// A preview: it lives on Sharadox's address and stays out of search engines until the site launches.
describeSearchEngine({
  origin: SITE.url,
  structuredDataTypes: ["Organization"],
  indexable: SITE.indexable,
  pages: [
    { path: "/pt", language: "pt-PT", heading: SITE.name },
    { path: "/en", language: "en", heading: SITE.name },
    { path: "/en/privacy", language: "en", heading: "Privacy Policy" },
    { path: "/pt/privacy", language: "pt-PT", heading: "Política de Privacidade" },
  ],
  routes: [
    "/pt/opengraph-image",
    "/en/twitter-image",
    "/llms.txt",
    "/.well-known/security.txt",
    "/apple-icon.png",
    "/icon-512.png",
  ],
});
describeInstallability("/pt");
describeLocaleMemory({
  browserLocale: "pt-PT",
  automaticPath: "/pt",
  switchName: "Idioma",
  pick: { link: "EN", path: "/en" },
});
describeSocialImages({ locales: LOCALES.locales, images: SOCIAL_IMAGES });
describeConsumerNotices("/pt");
// Once the home page is long enough to scroll, add test-web-library's describeLogoBackToTop({ path: "/en" }).

test("the footer leads to the privacy policy", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("contentinfo").getByRole("link", { name: "Privacy Policy" }).click();
  await expect(page).toHaveURL(/\/en\/privacy$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy Policy");
});

test("unknown addresses get the 404 in their language, and outside every route in the default one", async ({
  page,
}) => {
  expect((await page.goto("/pt/nada-aqui"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Esta página não está aqui.");
  await expect(page.getByRole("main").getByRole("link", { name: "Voltar à página inicial" })).toHaveAttribute(
    "href",
    "/pt",
  );
  expect((await page.goto("/nothing-here.txt"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page isn't here.");
});
