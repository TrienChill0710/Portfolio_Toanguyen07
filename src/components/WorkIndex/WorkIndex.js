"use client";

import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import styles from "./WorkIndex.module.css";

const pad = (n) => String(n).padStart(2, "0");

// Numbered project index: no. · title + summary · tags · year · cover.
// `filled` paints every row in its project colour (cream text, framed
// tilted cover); otherwise rows only fill on hover.
export default function WorkIndex({ projects = PROJECTS, filled = false }) {
  return (
    <section className={`${styles.index} ${filled ? styles.filled : ""}`}>
      <ul className={styles.list}>
        {projects.map((project, i) => (
          <li key={project.slug}>
            <Link
              href={`/work/${project.slug}`}
              className={styles.item}
              style={{ "--accent": project.hoverColor || project.color }}
            >
              <p className={`mono sm ${styles.no}`}>no.{pad(i + 1)}</p>

              <div className={styles.main}>
                <h3 className={styles.title}>{project.name}</h3>
                <p className={styles.summary}>{project.summary}</p>
              </div>

              <div className={styles.meta}>
                <p className="mono sm">{project.tags.join(" · ")}</p>
                <p className={`mono sm ${styles.role}`}>{project.role}</p>
              </div>

              <p className={`mono sm ${styles.year}`}>{project.year}</p>

              <div className={styles.thumb}>
                <img src={project.thumbnail} alt={project.name} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
