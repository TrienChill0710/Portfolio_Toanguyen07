"use client";

// Home = personal page:
// SmudgeRevealer (eraser hero) → AboutCopy → statement → Contact.

import SmudgeRevealer from "@/components/SmudgeRevealer/SmudgeRevealer";
import Spotlight from "@/components/Spotlight/Spotlight";
import AboutCopy from "@/components/AboutCopy/AboutCopy";
import ContactCards from "@/components/ContactCards/ContactCards";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <SmudgeRevealer
        lineOne="Rub Here"
        lineTwo="To Meet Me"
        callout="Go on"
        footer="Keep Digging"
        copy="I’m Toan Nguyen"
        subcopy="A perfection lover with a yearning for knowledge, always reach out for opportunities to improve myself and hone my skills."
      />
      <AboutCopy />
      {/* No images → no pinned fly-in, just a plain statement section. */}
      <Spotlight
        images={[]}
        heading="Design That Balances Business Impact And User Experience"
        callout="My thing"
        nav={["My Approach", "Center Stage"]}
        footer={["Keep Scrolling", "More Below"]}
      />
      <ContactCards />
    </main>
  );
}
