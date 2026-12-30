"use client";

import Callout from "@/components/Callout/Callout";
import Copy from "@/components/Copy/Copy";
import { CTA } from "@/data/profile";
import styles from "./ClosingCta.module.css";

// Last word on every page: repeats the hero promise as a question, then
// hands over to the contact cards.
export default function ClosingCta() {
  return (
    <section className={styles.cta}>
      <div className={`container pad ${styles.inner}`}>
        <Copy>
          <h2 className={styles.title}>
            {CTA.lineOne}
            <br />
            {CTA.lineTwo}
            <Callout
              className={styles.callout}
              label="Say hi"
              variant={2}
              rotation={14}
              top="-0.3em"
              right="0"
            />
          </h2>
        </Copy>
        <Copy>
          <p className={`lg ${styles.text}`}>{CTA.text}</p>
        </Copy>
      </div>
    </section>
  );
}
