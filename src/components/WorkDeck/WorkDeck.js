"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import SectionNav from "@/components/SectionNav/SectionNav";
import SectionFooter from "@/components/SectionFooter/SectionFooter";
import { FEATURED } from "@/data/projects";
import styles from "./WorkDeck.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Motion spec (prompt-scroll-animation.md) — keep these numbers.
const STEP = 0.85; // next card starts when the previous one is 85% in
const SCROLL_PER_UNIT = 1; // screen heights of scroll per card
const SCALE = [1, 0.975, 0.957, 0.938]; // by depth under the top card
const LIFT = [0, -3.5, -6.1, -8.4]; // yPercent by depth
const at = (arr, d, step) =>
  d < arr.length ? arr[d] : arr[arr.length - 1] + step * (d - arr.length + 1);

const pad = (n) => String(n).padStart(2, "0");

// Selected work as a dealt deck: the section pins, each card sweeps in from
// alternating sides (tilted ±9°, flattening linearly), lands on top, and the
// cards underneath shrink and lift so a thin strip of each shows on top.
// The last card lands slightly larger and lower; the deck unpins when it is in.
export default function WorkDeck({ projects = FEATURED }) {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useLenis(() => {
    ScrollTrigger.update();
  });

  useGSAP(
    () => {
      const section = sectionRef.current;
      const cards = cardsRef.current.filter(Boolean);
      if (!section || cards.length === 0) return;

      const last = cards.length - 1;
      const total = last * STEP + 1;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + total * SCROLL_PER_UNIT * window.innerHeight,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, i) => {
        const side = i % 2 === 0 ? -1 : 1; // -1 = from the left, 1 = from the right
        const t = i * STEP;
        const isLast = i === last;

        gsap.set(card, {
          zIndex: i + 1,
          transformOrigin: "50% 50%",
          scale: isLast ? 1.035 : 1,
          yPercent: isLast ? 4.4 : 0,
        });

        tl.fromTo(
          card,
          {
            x: () => side * window.innerWidth,
            y: () => window.innerHeight * 0.1,
            rotation: side * 9,
          },
          { x: 0, y: 0, rotation: 0, duration: 1, ease: "none" },
          t,
        );

        if (!isLast) {
          for (let j = 0; j < i; j++) {
            const depth = i - j;
            tl.to(
              cards[j],
              {
                scale: at(SCALE, depth, -0.018),
                yPercent: at(LIFT, depth, -2),
                duration: 0.37,
                ease: "power2.out",
              },
              t + 0.58,
            );
          }
        }
      });
    },
    { scope: sectionRef },
  );

  return (
    <section className={styles.deck} ref={sectionRef} id="work">
      <div className={styles.sectionNav}>
        <SectionNav left="Selected Work" right={`${pad(projects.length)} / Projects`} />
      </div>

      {projects.map((project, i) => (
        <Link
          href={`/work/${project.slug}`}
          key={project.slug}
          className={styles.card}
          style={{ "--card": project.hoverColor || project.color }}
          ref={(el) => {
            cardsRef.current[i] = el;
          }}
        >
          <div className={styles.info}>
            <div className={styles.label}>
              <span>( {pad(i + 1)} )</span>
              <span>{project.tags.join(" + ")}</span>
            </div>
            <h3 className={styles.title}>{project.shortName || project.name}</h3>
          </div>

          <div className={styles.media}>
            <img src={project.thumbnail || project.cover} alt={project.name} />
          </div>
        </Link>
      ))}

      <div className={styles.sectionFooter}>
        <SectionFooter left="Keep Scrolling" right="Click A Card To Open" />
      </div>
    </section>
  );
}
