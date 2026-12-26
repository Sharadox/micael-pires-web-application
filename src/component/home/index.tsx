import { HeroGuide } from "@sharadox/sharadox-web-library/component/hero/guide";
import { Section } from "@sharadox/sharadox-web-library/component/section";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { FloatingLogo } from "@sharadox/micael-pires-web-application/component/floating-logo";
import { markDrawings } from "@sharadox/micael-pires-web-application/content/mark";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";
import type { HomeProperties } from "@sharadox/micael-pires-web-application/component/home/type";
import styles from "./index.module.scss";

/**
 * The home page: the whole first screen under the bar, in Sharadox's grid frame (its Section's side rails; the
 * footer's crosses mark where they meet it), with sharadox.com's hero blueprint (HeroGuide: dashed guides drawing themselves in, light running along them, held
 * still with reduced motion) behind the Micael Pires logo floating in 3D.
 * Its heading and description are there for search engines, AI assistants and screen readers, not drawn.
 *
 * @example
 * <Home locale="en" />
 */
export function Home({ locale }: HomeProperties) {
  return (
    <Section className={styles.home} padded={false} crosses={false}>
      <h1 id="home-title" className={styles.hidden}>
        {SITE.name}
      </h1>
      <p className={styles.hidden}>{translate(SITE.description, locale)}</p>
      <HeroGuide />
      <FloatingLogo drawings={markDrawings()} label={SITE.name} />
    </Section>
  );
}
