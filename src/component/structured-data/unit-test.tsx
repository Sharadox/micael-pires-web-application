import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { StructuredData } from "@sharadox/micael-pires-web-application/component/structured-data";

afterEach(cleanup);

test("describes Micael Pires, founder of Sharadox, and the website, in the page's language", () => {
  const { container } = render(<StructuredData locale="pt" />);
  const data = JSON.parse(container.querySelector('script[type="application/ld+json"]')!.textContent!);
  const [person, website] = data["@graph"];
  expect(person).toMatchObject({
    "@type": "Person",
    name: "Micael Pires",
    url: "https://micaelpires.com",
    jobTitle: "Fundador",
    worksFor: { "@type": "Organization", name: "Sharadox", url: "https://sharadox.com" },
  });
  expect(person.sameAs).toEqual(["https://github.com/MicaelPiresCom", "https://sharadox.com"]);
  expect(person.image).toBe(
    "https://micaelpires.com/source/icon/rounded/black/brand/add/background/square/black/background/index.png",
  );
  expect(website).toMatchObject({ "@type": "WebSite", inLanguage: "pt", author: { "@id": person["@id"] } });
});
