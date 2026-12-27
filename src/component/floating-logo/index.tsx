"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { useStyle } from "@sharadox/style-web-library/use-style";
import { classNames } from "@sharadox/web-library/class-name";
import { softwareRendering } from "@sharadox/micael-pires-web-application/utility/software-rendering";
import { CORNER_STYLES } from "@sharadox/sharadox-web-library/content/style";
import type { Corner } from "@sharadox/micael-pires-web-application/content/mark";
import type { FloatingLogoProperties } from "@sharadox/micael-pires-web-application/component/floating-logo/type";
import styles from "./index.module.scss";

const FloatingMarkScene = dynamic(() => import("@sharadox/animation-web-library/floating-mark-scene"), { ssr: false });

/** Polished silver on the dark styles, dark graphite on the light ones: the mark reads as metal on either. */
export const MATERIAL = {
  dark: { color: "#ffffff", metalness: 1, roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.2 },
  light: { color: "#1f1f1f", metalness: 0.85, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15 },
} as const;

/** The flat icon of the styles a first visit opens in (Black, Rounded): the page's largest paint. */
const FIRST_ICON = "/source/icon/rounded/black/brand/index.svg";

/** The mark's size: half the smaller side of the screen. */
const SHARE = 0.5;

/**
 * The page's centerpiece: the Micael Pires icon floating in 3D in the middle of its box, half the smaller side of the
 * screen, in the corner and color styles chosen. The flat icon is there from the first paint, the same size and place
 * (no layout shift, no spinner); the 3D scene loads once the browser is idle and fades in over it as the flat one
 * fades out. It faces the pointer when near, can be grabbed and spun, and holds still with reduced motion
 * (animation-web-library's FloatingMarkScene). Without WebGL, or with WebGL drawn on the processor, the flat icon stays.
 *
 * @example
 * <FloatingLogo drawings={markDrawings()} label="Micael Pires" />
 */
export function FloatingLogo({ drawings, label }: FloatingLogoProperties) {
  // The first visit's style (Black, Rounded): its icon is asked for with the page, not after the stylesheet.
  preload(FIRST_ICON, { as: "image", fetchPriority: "high" });
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [fit, setFit] = useState(SHARE);
  const corner = useStyle(CORNER_STYLES, "corner").style as Corner;
  const color = useStyle(CORNER_STYLES, "color").style;
  const scheme = CORNER_STYLES.groups[0]!.options.find((option) => option.name === color)?.scheme ?? "dark";
  useEffect(() => {
    // The 3D scene waits for the page to settle, so it never delays what the visitor sees first.
    // Drawn on the processor, the scene would keep it busy every frame: the flat icon stays instead.
    const load = () => setReady(!softwareRendering());
    const idle = window.requestIdleCallback?.(load, { timeout: 1500 }) ?? window.setTimeout(load, 200);
    // Half the screen's smaller side, as a share of the box's smaller side (the box is the space under the bar).
    const measure = () => {
      const bounds = box.current!.getBoundingClientRect();
      const smaller = Math.min(bounds.width, bounds.height);
      if (smaller > 0) setFit((SHARE * Math.min(window.innerWidth, window.innerHeight)) / smaller);
    };
    measure();
    addEventListener("resize", measure);
    return () => {
      removeEventListener("resize", measure);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);
  return (
    <div ref={box} className={styles.stage}>
      <div
        className={classNames(styles.flat, started && styles.hidden)}
        // Once the 3D logo is drawn it carries the name; the faded flat one is then only decoration.
        {...(started ? { "aria-hidden": true } : { role: "img", "aria-label": label })}
      >
        {/* A CSS image of the brand's own file for the corner and color styles chosen, not inline SVG: browsers
            count it as the page's largest paint, at the first paint, instead of the 3D scene arriving later. */}
        <span className={styles.icon} />
      </div>
      {ready && (
        <FloatingMarkScene
          svg={drawings[corner] ?? drawings.rounded}
          label={label}
          fit={fit}
          entrance="fade"
          rest={{ yaw: -0.18, pitch: 0.05 }}
          material={MATERIAL[scheme]}
          onStart={() => setStarted(true)}
          className={styles.scene}
        />
      )}
    </div>
  );
}
