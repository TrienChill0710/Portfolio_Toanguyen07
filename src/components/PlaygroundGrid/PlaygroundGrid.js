"use client";

import Link from "next/link";
import { TiLocationArrow } from "react-icons/ti";
import SectionNav from "@/components/SectionNav/SectionNav";
import Callout from "@/components/Callout/Callout";
import Copy from "@/components/Copy/Copy";
import ClosingCta from "@/components/ClosingCta/ClosingCta";
import ContactCards from "@/components/ContactCards/ContactCards";
import { PLAYGROUND, PLAYGROUND_LINKS } from "@/data/projects";
import styles from "./PlaygroundGrid.module.css";

// Visual work kept apart from the case studies: redesigns and UI shots,
// each a big image with name + year. Internal ones open their page,
// external ones (Behance, Dribbble) open in a new tab.
const ITEMS = [
  ...PLAYGROUND.map((project) => ({
    key: project.slug,
    name: project.name,
    year: project.year,
    tags: project.tags,
    src: project.thumbnail,
    href: `/work/${project.slug}`,
    external: false,
  })),
  ...PLAYGROUND_LINKS.map((item) => ({
    key: item.href,
    tags: [],
    ...item,
    external: true,
  })),
];

export default function PlaygroundGrid() {
  return (
    <main className={styles.page}>
      <section className={styles.intro}>
        <SectionNav left="( Playground )" right="Visual Work" />
        <div className={`container pad ${styles.introBody}`}>
          <Copy animateOnScroll={false} delay={1.125}>
            <h1 className={styles.title}>
              Playground
              <Callout
                className={styles.callout}
                label="Just for fun"
                variant={1}
                rotation={-14}
                top="-0.2em"
                right="-0.6em"
              />
            </h1>
          </Copy>
          <Copy animateOnScroll={false} delay={1.2}>
            <p className="md">
              Redesigns, UI explorations and visual craft, separate from the
              product case studies.
            </p>
          </Copy>
        </div>
      </section>

      <section className={`container pad ${styles.grid}`}>
        {ITEMS.map((item) => {
          const body = (
            <>
              <div className={styles.thumb}>
                <img src={item.src} alt={item.name} loading="lazy" />
              </div>
              <div className={styles.meta}>
                <p className={styles.name}>{item.name}</p>
                <p className="mono sm">{item.year}</p>
              </div>
              <p className={`mono sm ${styles.tags}`}>
                {item.external ? (
                  <>
                    Visit <TiLocationArrow aria-hidden="true" />
                  </>
                ) : (
                  item.tags.join(" · ")
                )}
              </p>
            </>
          );
          return item.external ? (
            <a
              key={item.key}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              {body}
            </a>
          ) : (
            <Link key={item.key} href={item.href} className={styles.card}>
              {body}
            </Link>
          );
        })}
      </section>

      <ClosingCta />
      <ContactCards />
    </main>
  );
}
