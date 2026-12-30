"use client";

import Link from "next/link";
import { TiLocationArrow } from "react-icons/ti";
import SectionNav from "@/components/SectionNav/SectionNav";
import SectionFooter from "@/components/SectionFooter/SectionFooter";
import Callout from "@/components/Callout/Callout";
import Copy from "@/components/Copy/Copy";
import { PROFILE } from "@/data/profile";
import styles from "./AboutCopy.module.css";

export default function AboutCopy() {
  return (
    <section className={styles.aboutCopy}>
      <SectionNav left="Get To Know Me" right="The Story" />

      <div className={`container pad ${styles.inner}`}>
        <Copy>
          <h5 className={styles.headline}>
            A Vietnamese-Born Designer Who Lives A Freestyle Life.
            <Callout
              className={styles.callout}
              label="That's me"
              variant={4}
              rotation={12}
              top="0.65em"
              right="0.5em"
            />
          </h5>
        </Copy>

        <div className={styles.row}>
          <div className={styles.copy}>
            <Copy>
              <p>
                {PROFILE.intro} {PROFILE.story}
              </p>
            </Copy>
            <Copy>
              <p className={`mono ${styles.link}`}>
                <Link href="/#work">
                  See My Work{" "}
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
      </div>

      <SectionFooter left={PROFILE.role} right="Onward" />
    </section>
  );
}
