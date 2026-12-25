import { translate } from "@sharadox/internationalization-web-library/translate";
import { Button } from "@sharadox/sharadox-web-library/component/button";
import { ACCOUNT } from "@sharadox/micael-pires-web-application/content/account";
import type { SignInProperties } from "@sharadox/micael-pires-web-application/component/sign-in/type";

/**
 * The bar's Sign In button: to the Sharadox account's sign-in page, carrying this page (`?return=`) so signing in
 * leads back here.
 *
 * @example
 * <SignIn locale="en" page="https://micaelpires.com/en" />
 */
export function SignIn({ locale, page }: SignInProperties) {
  const address = `${ACCOUNT.signInUrl}/${locale}/authentication?return=${encodeURIComponent(page)}`;
  return (
    <Button href={address} size="small">
      {translate(ACCOUNT.label, locale)}
    </Button>
  );
}
