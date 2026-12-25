import { PageFrame } from "@sharadox/sharadox-web-library/component/page-frame";
import { CORNER_STYLES } from "@sharadox/sharadox-web-library/content/style";
import { Logo } from "@sharadox/micael-pires-web-application/component/logo";
import { SignIn } from "@sharadox/micael-pires-web-application/component/sign-in";
import { ACCOUNT } from "@sharadox/micael-pires-web-application/content/account";
import { FOUNDED, SITE } from "@sharadox/micael-pires-web-application/content/site";
import type { FrameProperties } from "@sharadox/micael-pires-web-application/component/frame/type";

/** Micael Pires's profiles' label for screen readers. */
const ELSEWHERE = { en: "Micael Pires elsewhere", pt: "Micael Pires noutros lugares" } as const;

/**
 * Everything around a page of micaelpires.com: Sharadox's bar and footer (sharadox-web-library's PageFrame, the same
 * on every Sharadox family site) with Micael Pires's logo, no section links, the Sign In button when it is switched on
 * (`ACCOUNT.signIn`), the color and corner styles, the legal row, the cookie panel and "Website by Sharadox".
 *
 * @example
 * <Frame locale="en" path="/privacy"><PrivacyPage locale="en" policy={PRIVACY} /></Frame>
 */
export function Frame({ locale, path = "", children }: FrameProperties) {
  return (
    <PageFrame
      locale={locale}
      path={path}
      navigation={{
        logo: <Logo locale={locale} />,
        links: [],
        action: ACCOUNT.signIn ? <SignIn locale={locale} page={`${SITE.url}/${locale}${path}`} /> : null,
        styles: CORNER_STYLES,
      }}
      footer={{
        brand: {
          name: SITE.name,
          logo: <Logo locale={locale} />,
          email: SITE.email,
          founded: FOUNDED,
          socialLabel: ELSEWHERE,
        },
        sections: false,
        license: false,
        credit: true,
        styles: CORNER_STYLES,
      }}
    >
      {children}
    </PageFrame>
  );
}
