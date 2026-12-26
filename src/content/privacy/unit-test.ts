import { expect, test } from "vitest";
import { privacyPolicy } from "@sharadox/privacy-web-library/privacy-policy";
import { PRIVACY } from "@sharadox/micael-pires-web-application/content/privacy";

test("Micael Pires answers for the data; the site keeps only the language, the styles and the cookie answer", () => {
  const text = JSON.stringify(privacyPolicy(PRIVACY, "en"));
  expect(PRIVACY.controller).toMatchObject({ name: "Micael Pires", email: "contact@micaelpires.com" });
  for (const part of ["the language you chose", "the color and corner styles you chose", "Vercel", "Proton"])
    expect(text).toContain(part);
  expect(PRIVACY.contactForm).toBeUndefined();
});
