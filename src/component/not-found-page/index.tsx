"use client";
import { usePathname } from "next/navigation";
import { NotFound } from "@sharadox/template-client-web-library/component/not-found";
import { PageFrame } from "@sharadox/template-client-web-library/component/page-frame";
import { LOCALES } from "@sharadox/template-client-web-library/content/locale";
import type { NotFoundPageProperties } from "@sharadox/micael-pires-web-application/component/not-found-page/type";

/**
 * The whole 404 page. Not-found pages get no route parameters, so the language comes from the address: its first
 * segment when it is a published locale, otherwise the default. The language switch keeps the rest of the address.
 */
export function NotFoundPage({ path }: NotFoundPageProperties) {
  const current = usePathname();
  const { locale, path: after } = LOCALES.splitPath(path ?? current ?? "/");
  return (
    <PageFrame locale={locale} path={after}>
      <NotFound locale={locale} />
    </PageFrame>
  );
}
