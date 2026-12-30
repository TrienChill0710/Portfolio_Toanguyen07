"use client";

import Link from "next/link";
import { TiLocationArrow } from "react-icons/ti";
import SectionNav from "@/components/SectionNav/SectionNav";
import Callout from "@/components/Callout/Callout";
import Copy from "@/components/Copy/Copy";
import { PLAYGROUND } from "@/data/projects";
import styles from "./PlaygroundTeaser.module.css";

// One big link from Home to /playground, with a peek at the shots inside.
export default function PlaygroundTeaser() {
  return (
    <section className={styles.teaser}>
      <SectionNav left="Side Quests" right="Visual Work" />

      <Link href="/playground" className={`container pad ${styles.inner}`}>
        <Copy>
          <h2 className={styles.title}>
            Explore My Playground
            <Callout
              className={styles.callout}
              label="UI, for fun"
              variant={1}
              rotation={-12}
              top="-0.4em"
              right="0.2em"
            />
          </h2>
        </Copy>

        <div className={styles.thumbs} aria-hidden="true">
          {PLAYGROUND.map((project, i) => (
            <div
              key={project.slug}
              className={styles.thumb}
              style={{ "--r": `${i % 2 ? 4 : -4}deg` }}
            >
              <img src={project.thumbnail} alt="" loading="lazy" />
            </div>
          ))}
        </div>

        <p className={`mono ${styles.cta}`}>
          Open Playground <TiLocationArrow aria-hidden="true" />
        </p>
      </Link>
    </section>
  );
}
