import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => {} }), usePathname: () => "/en" }));
const account = vi.hoisted(() => ({ signIn: false }));
vi.mock("@sharadox/micael-pires-web-application/content/account", async (original) => {
  const { ACCOUNT } = await original<typeof import("@sharadox/micael-pires-web-application/content/account")>();
  return {
    get ACCOUNT() {
      return { ...ACCOUNT, signIn: account.signIn };
    },
  };
});
const { Frame } = await import("@sharadox/micael-pires-web-application/component/frame");

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  account.signIn = false;
});

test("Sharadox's bar and footer, with Micael Pires's logo, both style switches and the credit line", () => {
  const { container } = render(
    <Frame locale="en" path="/privacy">
      <p>Page</p>
    </Frame>,
  );
  const bar = screen.getByRole("banner");
  expect(within(bar).getByRole("link", { name: "Micael Pires" }).getAttribute("href")).toBe("/en");
  expect(within(bar).getByRole("radiogroup", { name: "Corners" })).toBeTruthy();
  expect(within(bar).queryByRole("link", { name: "Sign In" })).toBeNull();
  expect(within(bar).queryByRole("link", { name: /Start a Project/ })).toBeNull();
  expect(container.querySelector("main")!.textContent).toBe("Page");
  const footer = container.querySelector("footer")!;
  expect(footer.textContent).toMatch(/© 2026(–\d{4})? Micael Pires · All rights reserved\./);
  expect(footer.querySelector('a[href="https://sharadox.com"]')!.closest("p")!.textContent).toContain("Website by");
  expect(within(footer).getByRole("link", { name: "contact@micaelpires.com" })).toBeTruthy();
});

test("the Sign In button, once switched on, leads to the Sharadox account and back to this page", () => {
  account.signIn = true;
  render(
    <Frame locale="pt" path="/privacy">
      <p>Página</p>
    </Frame>,
  );
  const signIn = within(screen.getByRole("banner")).getByRole("link", { name: "Iniciar Sessão" });
  expect(signIn.getAttribute("href")).toBe(
    `https://account.sharadox.com/pt/authentication?return=${encodeURIComponent("https://micaelpires.com/pt/privacy")}`,
  );
});
