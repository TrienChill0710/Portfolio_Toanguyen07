"use client";

import SectionNav from "@/components/SectionNav/SectionNav";
import WorkIndex from "@/components/WorkIndex/WorkIndex";
import { FEATURED } from "@/data/projects";
import styles from "./SelectedWork.module.css";

const pad = (n) => String(n).padStart(2, "0");

// Home → Selected work: the case studies as full-width colour bands.
export default function SelectedWork() {
  return (
    <section className={styles.section} id="work">
      <SectionNav
        left="Selected Work"
        right={`${pad(FEATURED.length)} / Case Studies`}
      />
      <WorkIndex projects={FEATURED} filled />
    </section>
  );
}
