"use client";

import Link from "next/link";
import { TiLocationArrow } from "react-icons/ti";
import SectionNav from "@/components/SectionNav/SectionNav";
import SectionFooter from "@/components/SectionFooter/SectionFooter";
import Callout from "@/components/Callout/Callout";
import Copy from "@/components/Copy/Copy";
import { HERO, PROFILE } from "@/data/profile";
import styles from "./HomeIntro.module.css";

// Positioning block right after the hero: a big claim, one sentence on how
// you work, what you're doing now, and the three facts a recruiter scans for.
export default function HomeIntro() {
  return (
    <section className={styles.intro}>
      <SectionNav left="Get To Know Me" right="The Short Version" />

      <div className={`container pad ${styles.inner}`}>
        {HERO.openToWork && (
          <p className={`mono sm ${styles.badge}`}>
            <span className={styles.dot} aria-hidden="true" />
            Open to work
          </p>
        )}

        <Copy>
          <h2 className={styles.headline}>
            {HERO.lineOne}
            <br />
            {HERO.lineTwo}
            <Callout
              className={styles.callout}
              label="My thing"
              variant={4}
              rotation={10}
              top="-0.35em"
              right="0.1em"
            />
          </h2>
        </Copy>

        <div className={styles.row}>
          <div className={styles.copy}>
            <Copy>
              <p className="lg">{HERO.positioning}</p>
            </Copy>
            <Copy>
              <p className={styles.currently}>{HERO.currently}</p>
            </Copy>
            <Copy>
              <p className={`mono ${styles.link}`}>
                <Link href="/#work">
                  See Selected Work{" "}
                  <TiLocationArrow className={styles.arrow} aria-hidden="true" />
                  <span className={styles.underline} aria-hidden="true" />
                </Link>
              </p>
            </Copy>
          </div>

          <div className={styles.media}>
            <img src={PROFILE.portrait} alt={PROFILE.name} />
          </div>
        </div>

        <ul className={styles.meta}>
          {HERO.meta.map((item) => (
            <li key={item.label}>
              <p className="mono sm">{item.label}</p>
              <p className="lg">{item.value}</p>
            </li>
          ))}
        </ul>
      </div>

      <SectionFooter left={PROFILE.role} right="Selected Work Below" />
    </section>
  );
}
