"use client";

import Projects from "@/components/Projects/Projects";
import SectionNav from "@/components/SectionNav/SectionNav";
import SectionFooter from "@/components/SectionFooter/SectionFooter";
import Callout from "@/components/Callout/Callout";
import Copy from "@/components/Copy/Copy";
import styles from "./work.module.css";

export default function WorkPage() {
  return (
    <main className={styles.page}>
      <section className={styles.intro}>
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

        <div className={styles.sectionFooter}>
          <SectionFooter
            left={
              <Copy variant="scramble" animateOnScroll={false} delay={1.25}>
                <span>Case Studies</span>
              </Copy>
            }
            right={
              <Copy variant="scramble" animateOnScroll={false} delay={1.25}>
                <span>2023 Onward</span>
              </Copy>
            }
          />
        </div>
      </section>

      <Projects />

      <section className={styles.outro}>
        <div className={styles.sectionNav}>
          <SectionNav left="Still Designing" right="All Work" />
        </div>

        <h1>
          More Case Studies On The Way
          <Callout
            className={styles.callout}
            label="Coming soon"
            variant={3}
            rotation={15}
            top="0.7em"
            right="0.75em"
          />
        </h1>

        <div className={styles.sectionFooter}>
          <SectionFooter left="Stay Tuned" right="Check Back Soon" />
        </div>
      </section>
    </main>
  );
}
