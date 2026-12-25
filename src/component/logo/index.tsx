import Link from "next/link";
import { LogotypeLeftToRightLeftToRightSansSerifEmphasisEmphasisCircleBlackBrand as Circle } from "@sharadox/micael-pires-brand-web-library/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/circle/black/brand";
import { LogotypeLeftToRightLeftToRightSansSerifEmphasisEmphasisRoundedBlackBrand as Rounded } from "@sharadox/micael-pires-brand-web-library/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/rounded/black/brand";
import { LogotypeLeftToRightLeftToRightSansSerifEmphasisEmphasisSquareBlackBrand as Square } from "@sharadox/micael-pires-brand-web-library/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/square/black/brand";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";
import type { LogoProperties } from "@sharadox/micael-pires-web-application/component/logo/type";
import styles from "./index.module.scss";

/**
 * The Micael Pires logotype, "[icon] Micael Pires", linking home, at every Sharadox family site's one logo height
 * (28px): the brand's generated drawing in the corner style chosen (`data-style-corner`, set before the page paints)
 * and in the color style's foreground. Only decoration: the link names it.
 *
 * @example
 * <Logo locale="en" />
 */
export function Logo({ locale }: LogoProperties) {
  return (
    <Link href={`/${locale}`} className={styles.logo} aria-label={SITE.name}>
      <Square fill="currentColor" className={styles.square} />
      <Rounded fill="currentColor" className={styles.rounded} />
      <Circle fill="currentColor" className={styles.circle} />
    </Link>
  );
}
