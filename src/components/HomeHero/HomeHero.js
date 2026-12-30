"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Callout from "@/components/Callout/Callout";
import { HERO, PROFILE } from "@/data/profile";
import styles from "./HomeHero.module.css";

gsap.registerPlugin(useGSAP);

const DELAY = 0.5;

// Bold the key phrases of the positioning line, like the reference.
const EMPHASIS = ["business effectiveness", "user experience", "end-to-end"];
function emphasize(text) {
  const re = new RegExp(`(${EMPHASIS.join("|")})`, "gi");
  return text
    .split(re)
    .map((part, i) =>
      EMPHASIS.includes(part.toLowerCase()) ? <strong key={i}>{part}</strong> : part,
    );
}

// Hand-drawn line icons (stroke only, inherit colour).
const Sparkle = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M18 6c1.5 9 4 11.5 13 13-9 1.5-11.5 4-13 13-1.5-9-4-11.5-13-13 9-1.5 11.5-4 13-13z" />
    <path d="M38 4c.6 3.6 1.6 4.6 5.2 5.2-3.6.6-4.6 1.6-5.2 5.2-.6-3.6-1.6-4.6-5.2-5.2 3.6-.6 4.6-1.6 5.2-5.2z" />
  </svg>
);

const PenTool = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M6 14l20 6M58 22l-20-2" />
    <circle cx="6" cy="14" r="2.5" />
    <circle cx="58" cy="22" r="2.5" />
    <path d="M32 18l-12 18 6 14h12l6-14z" />
    <path d="M32 18v14" />
    <circle cx="32" cy="34" r="2" />
    <path d="M26 50h12v6H26z" />
  </svg>
);

const Coffee = () => (
  <svg viewBox="0 0 56 64" aria-hidden="true">
    <path d="M10 18h36l-4 40H14z" />
    <path d="M8 12h40v6H8z" />
    <path d="M13 32h30" />
    <path d="M30 12l6-10 6 3" />
    <path d="M12 26h32" strokeDasharray="2 4" />
  </svg>
);

// Scroll cue: mono label + a nudging arrow, links to Selected work.
function ScrollCue() {
  return (
    <Link href="/#work" className={styles.cue}>
      <span>Scroll to explore my work</span>
      <svg className={styles.cueArrow} viewBox="0 0 24 40" aria-hidden="true">
        <path d="M12 2v34M3 27l9 9 9-9" />
      </svg>
    </Link>
  );
}

// First view, centred: greeting with an inline round portrait, the
// positioning line, a scroll cue, and floating stickers.
export default function HomeHero() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(sectionRef);
      gsap
        .timeline({ delay: DELAY })
        .from(q("[data-line]"), {
          yPercent: 110,
          duration: 1,
          stagger: 0.12,
          ease: "power4.out",
        })
        .from(
          q("[data-avatar]"),
          { scale: 0, rotation: -30, duration: 0.9, ease: "back.out(1.8)" },
          "-=0.75",
        )
        .from(
          q("[data-sub]"),
          { opacity: 0, y: 16, duration: 0.7, ease: "power2.out" },
          "-=0.5",
        )
        .to(
          q("[data-sub] strong"),
          {
            backgroundSize: "100% 100%",
            duration: 0.7,
            stagger: 0.25,
            ease: "power2.inOut",
          },
          "-=0.1",
        )
        .from(
          q("[data-sticker]"),
          {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "back.out(2.2)",
          },
          "-=0.4",
        )
        .from(
          q("[data-badge]"),
          { scale: 0.6, opacity: 0, duration: 0.7, ease: "back.out(1.6)" },
          "-=0.5",
        );
    },
    { scope: sectionRef },
  );

  return (
    <section className={styles.hero} ref={sectionRef}>
      {/* floating stickers */}
      <span className={`${styles.sticker} ${styles.s1}`} data-sticker>
        <span className={styles.float}>
          <span className={styles.sparkle}><Sparkle /></span>
          <Callout label="Product Designer" variant={1} rotation={-12} />
        </span>
      </span>
      <span className={`${styles.sticker} ${styles.s2}`} data-sticker>
        <span className={`${styles.float} ${styles.icon}`}><Coffee /></span>
      </span>
      <span className={`${styles.sticker} ${styles.s3}`} data-sticker>
        <span className={`${styles.float} ${styles.icon}`}><PenTool /></span>
      </span>
      <span className={`${styles.sticker} ${styles.s4}`} data-sticker>
        <span className={styles.float}>
          <Callout label="AI Workflow" variant={2} rotation={14} />
        </span>
      </span>

      <div className={styles.center}>
        <h1 className={styles.headline}>
          <span className={styles.mask}>
            <span className={styles.line} data-line>
              Hello!
              <span className={styles.avatar} data-avatar>
                <img src="/images/about/hero-avatar.jpg" alt={PROFILE.name} />
              </span>
              I&apos;m {PROFILE.shortName},
            </span>
          </span>
          <span className={styles.mask}>
            <span className={styles.line} data-line>
              a product designer.
            </span>
          </span>
        </h1>

        <p className={styles.sub} data-sub>
          {emphasize(HERO.positioning)}
        </p>

        <div data-badge>
          <ScrollCue />
        </div>
      </div>
    </section>
  );
}
