"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import SectionFooter from "@/components/SectionFooter/SectionFooter";
import Callout from "@/components/Callout/Callout";
import Copy from "@/components/Copy/Copy";
import styles from "./Stats.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PARTNERS = [
  "OpenCommerce Group",
  "Vnext Software",
  "Bond VietNam",
  "Vconnex",
  "UX Foundation",
  "Thuong Mai University",
];

export default function Stats() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const cardRefs = useRef([]);

  useLenis(() => {
    ScrollTrigger.update();
  });

  useGSAP(
    () => {
      const grid = gridRef.current;
      const cards = cardRefs.current.filter(Boolean);
      if (!grid || cards.length === 0) return;

      gsap.set(cards, {
        rotationX: -90,
        transformOrigin: "50% 0%",
        transformPerspective: 1200,
        force3D: true,
      });

      const tween = gsap.to(cards, {
        rotationX: 0,
        duration: 1.05,
        ease: "power3.out",
        stagger: {
          each: 0.12,
          from: "start",
        },
        overwrite: "auto",
        paused: true,
      });

      const trigger = ScrollTrigger.create({
        trigger: grid,
        start: "top 95%",
        once: true,
        onEnter: () => tween.play(),
      });

      return () => {
        tween.kill();
        trigger.kill();
      };
    },
    { scope: sectionRef },
  );

  const setCardRef = (index) => (el) => {
    cardRefs.current[index] = el;
  };

  return (
    <section className={styles.stats} ref={sectionRef}>
      <div className={`container pad ${styles.inner}`}>
        <header className={styles.header}>
          <Copy>
            <h4>
              Toan In Numbers
              <Callout
                className={styles.callout}
                label="So far"
                variant={2}
                rotation={-20}
                top="0.75em"
                left="-0.25em"
              />
            </h4>
          </Copy>
        </header>

        <div className={styles.grid} ref={gridRef}>
          <div className={`${styles.col} ${styles.colLeft}`}>
            <article
              className={`${styles.card} ${styles.cardMedia}`}
              ref={setCardRef(0)}
            >
              <img src="/images/work/tikop-goal-based-saving/goal.jpg" alt="" />
              <div className={styles.overlay}>
                <p className="mono">Years in digital products</p>
                <h4>3+</h4>
              </div>
            </article>

            <article
              className={`${styles.card} ${styles.cardLight}`}
              ref={setCardRef(1)}
            >
              <h4>04</h4>
              <p className={`mono ${styles.meta}`}>Case studies in this portfolio</p>
            </article>

            <article
              className={`${styles.card} ${styles.cardAccent}`}
              ref={setCardRef(2)}
            >
              <p className="mono">Users tested across case studies</p>
              <h3>13</h3>
            </article>
          </div>

          <div className={`${styles.col} ${styles.colRight}`}>
            <article
              className={`${styles.card} ${styles.cardTall}`}
              ref={setCardRef(3)}
            >
              <img src="/images/work/printbase-pod-ai/cover.jpg" alt="" />
              <div className={styles.overlay}>
                <p className="mono">Teams I&apos;ve worked with</p>
                <h3>04</h3>
              </div>
            </article>

            <article
              className={`${styles.card} ${styles.cardDark}`}
              ref={setCardRef(4)}
            >
              <h6>Where I&apos;ve been</h6>
              <ul className={styles.list}>
                {PARTNERS.map((name) => (
                  <li key={name}>
                    <p className="mono sm">{name}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>

      <SectionFooter left="Counted twice" right="And growing" />
    </section>
  );
}
