"use client";
import { usePathname } from "next/navigation";
import { NotFound } from "@sharadox/sharadox-web-library/component/not-found";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { Frame } from "@sharadox/micael-pires-web-application/component/frame";
import type { NotFoundPageProperties } from "@sharadox/micael-pires-web-application/component/not-found-page/type";

/**
 * The whole 404 page, Sharadox's (the same on every family site) in micaelpires.com's frame. Not-found pages get no
 * route parameters, so the language comes from the address: its first segment when it is a published locale,
 * otherwise the default.
 */
export function NotFoundPage({ path }: NotFoundPageProperties) {
  const current = usePathname();
  const address = path ?? current ?? "/";
  const { locale, path: after } = LOCALES.splitPath(address);
  return (
    <Frame locale={locale} path={after}>
      <NotFound locale={locale} path={address} />
    </Frame>
  );
}
