"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import SectionNav from "@/components/SectionNav/SectionNav";
import SectionFooter from "@/components/SectionFooter/SectionFooter";
import { FEATURED as ALL_PROJECTS } from "@/data/projects";
import styles from "./FeaturedWork.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CARD_Y_OFFSET = 5;
const CARD_SCALE_STEP = 0.075;

const PROJECTS = ALL_PROJECTS.map((project) => ({
  slug: project.slug,
  name: project.name,
  description: project.tagline || project.summary,
  tags: project.tags,
  image: project.cover,
  color: project.color,
}));

export default function FeaturedWork() {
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

      const totalCards = cards.length;
      const segmentSize = 1 / totalCards;

      // Match original init — only position + scale
      cards.forEach((card, i) => {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50 + i * CARD_Y_OFFSET,
          scale: 1 - i * CARD_SCALE_STEP,
        });
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        // One screen of scroll per card (the template's 4 cards = 4 screens).
        end: () => `+=${window.innerHeight * totalCards}`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const activeIndex = Math.min(
            Math.floor(progress / segmentSize),
            totalCards - 1,
          );
          const segProgress =
            (progress - activeIndex * segmentSize) / segmentSize;

          cards.forEach((card, i) => {
            if (i < activeIndex) {
              gsap.set(card, {
                yPercent: -250,
                rotationX: 35,
              });
            } else if (i === activeIndex) {
              gsap.set(card, {
                yPercent: gsap.utils.interpolate(-50, -200, segProgress),
                rotationX: gsap.utils.interpolate(0, 35, segProgress),
                scale: 1,
              });
            } else {
              const behindIndex = i - activeIndex;
              gsap.set(card, {
                yPercent: -50 + (behindIndex - segProgress) * CARD_Y_OFFSET,
                rotationX: 0,
                scale: 1 - (behindIndex - segProgress) * CARD_SCALE_STEP,
              });
            }
          });
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section className={styles.stickyCards} ref={sectionRef} id="work">
      <div className={styles.sectionNav}>
        <SectionNav left="Selected Work" right={`${String(PROJECTS.length).padStart(2, "0")} / Projects`} />
      </div>

      {PROJECTS.map((project, i) => (
        <Link
          href={`/work/${project.slug}`}
          key={project.slug}
          className={styles.card}
          style={{ backgroundColor: project.color }}
          ref={(el) => {
            cardsRef.current[i] = el;
          }}
        >
          <div className={styles.col}>
            <div className={styles.colTop}>
              <p className={`mono ${styles.tags} sm`}>
                {project.tags.join(" / ")}
              </p>
              <h6>{project.name}</h6>
            </div>
            <p className={styles.description}>{project.description}</p>
          </div>
          <div className={`${styles.col} ${styles.colMedia}`}>
            <img src={project.image} alt={project.name} />
          </div>
        </Link>
      ))}

      <div className={styles.sectionFooter}>
        <SectionFooter left="Click A Card" right="Read The Case Study" />
      </div>
    </section>
  );
}
