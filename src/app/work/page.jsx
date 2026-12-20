"use client";

import WorkIndex from "@/components/WorkIndex/WorkIndex";
import { PROJECTS } from "@/data/projects";
import SectionNav from "@/components/SectionNav/SectionNav";
import Callout from "@/components/Callout/Callout";
import Copy from "@/components/Copy/Copy";
import styles from "./work.module.css";

const years = PROJECTS.map((p) => p.year);
const COUNT = PROJECTS.length;
const RANGE = `${Math.min(...years)} — ${Math.max(...years)}`;

export default function WorkPage() {
  return (
    <main className={styles.page}>
      <section className={styles.intro}>
        <div className={styles.introNav}>
          <SectionNav left="( Index ) — All Work" right="Case Studies" />
        </div>

        <div className={styles.introBody}>
          <Copy animateOnScroll={false} delay={1.125}>
            <h1>
              Selected Work
              <Callout
                className={styles.callout}
                label="Click one"
                rotation={-20}
                top="0em"
                left="0.3em"
                variant={2}
              />
            </h1>
          </Copy>

          <Copy animateOnScroll={false} delay={1.2}>
            <p className={`md ${styles.lead}`}>
              Product and UI/UX work across e-commerce, fintech and SaaS, from
              AI-powered seller tools to mobile banking. Each one starts with a
              real user problem.
            </p>
          </Copy>
        </div>

        <div className={styles.summaryRow}>
          <Copy variant="scramble" animateOnScroll={false} delay={1.25}>
            <p className="mono sm">{COUNT} Best Projects</p>
          </Copy>
          <Copy variant="scramble" animateOnScroll={false} delay={1.25}>
            <p className="mono sm">{RANGE}</p>
          </Copy>
        </div>
      </section>

      <WorkIndex />

    </main>
  );
}
