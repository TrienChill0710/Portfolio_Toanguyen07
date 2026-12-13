"use client";

import Link from "next/link";
import Copy from "@/components/Copy/Copy";
import Callout from "@/components/Callout/Callout";
import SectionNav from "@/components/SectionNav/SectionNav";
import SectionFooter from "@/components/SectionFooter/SectionFooter";
import { getProject, getNextProject } from "@/data/projects";
import styles from "./ProjectDetail.module.css";

// Copy clones a single child, so never hand it a one-item array.
function single(nodes) {
  return nodes.length === 1 ? nodes[0] : nodes;
}

function Block({ block }) {
  switch (block.type) {
    case "heading":
      return (
        <div className={styles.subheading}>
          <Copy>
            <h6>{block.text}</h6>
          </Copy>
        </div>
      );

    case "text":
      return (
        <div className={styles.block}>
          <Copy>
            <p>{block.text}</p>
          </Copy>
        </div>
      );

    case "list":
      return (
        <div className={`${styles.block} ${styles.bullets}`}>
          <Copy stagger={0.04}>
            {single(block.items.map((item) => <p key={item}>{item}</p>))}
          </Copy>
        </div>
      );

    case "quote":
      return (
        <blockquote className={styles.quote}>
          <Copy>
            <p className="lg">“{block.text}”</p>
          </Copy>
          <p className={`mono sm ${styles.by}`}>— {block.by}</p>
        </blockquote>
      );

    case "image":
      return (
        <figure className={styles.figure}>
          <img src={block.src} alt={block.alt || ""} loading="lazy" />
        </figure>
      );

    case "table":
      return (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                {block.columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>
                      <p className="sm">{cell}</p>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    default:
      return null;
  }
}

function InfoSection({ title, blocks, isLast }) {
  return (
    <section
      className={`${styles.info} ${isLast ? styles.infoOutro : ""}`}
    >
      <div className={`container ${styles.infoInner}`}>
        <div className={styles.col}>
          <Copy>
            <h3>{title}</h3>
          </Copy>
        </div>
        <div className={styles.col}>
          {blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ProjectDetail({ slug }) {
  const project = getProject(slug);
  const next = getNextProject(slug);
  if (!project) return null;

  const sections = [
    { title: "Overview", blocks: project.intro.map((text) => ({ type: "text", text })) },
    ...project.sections,
  ];
  const lastInfoIndex = sections.findLastIndex((s) => s.type !== "preview");

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.col}>
          <div className={styles.heroImg}>
            <div className={styles.heroImgWrapper}>
              <img src={project.cover} alt={project.name} />
            </div>
          </div>
        </div>

        <div className={styles.col}>
          <div className={`container ${styles.heroContent}`}>
            <div className={styles.pageTitle}>
              <Copy animateOnScroll={false} delay={1.125}>
                <h3>{project.name}</h3>
              </Copy>
            </div>

            <div className={styles.row}>
              <div className={styles.subCol}>
                <Copy animateOnScroll={false} delay={1.25}>
                  <p className="mono sm">Role</p>
                </Copy>
                <Copy animateOnScroll={false} delay={1.3}>
                  <p className="lg">{project.role}</p>
                </Copy>
              </div>
              <div className={styles.subCol}>
                <Copy animateOnScroll={false} delay={1.25}>
                  <p className="mono sm">Timeline</p>
                </Copy>
                <Copy animateOnScroll={false} delay={1.3}>
                  <p className="lg">{project.period}</p>
                </Copy>
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.subCol}>
                <Copy animateOnScroll={false} delay={1.35}>
                  <p className="mono sm">Context</p>
                </Copy>
                <Copy animateOnScroll={false} delay={1.4}>
                  <p className="lg">{project.company}</p>
                </Copy>
              </div>
              <div className={styles.subCol}>
                <Copy animateOnScroll={false} delay={1.35}>
                  <p className="mono sm">Tags</p>
                </Copy>
                <Copy animateOnScroll={false} delay={1.4}>
                  <p className="lg">{project.tags.join(" · ")}</p>
                </Copy>
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.subCol}>
                <Copy animateOnScroll={false} delay={1.45}>
                  <p className="mono sm">Tools</p>
                </Copy>
                <Copy animateOnScroll={false} delay={1.5}>
                  <p className="lg">{project.tools.join(" · ")}</p>
                </Copy>
              </div>
              <div className={styles.subCol}>
                <Copy animateOnScroll={false} delay={1.5}>
                  <p>{project.summary}</p>
                </Copy>
              </div>
            </div>
          </div>
        </div>
      </section>

      {sections.map((section, i) =>
        section.type === "preview" ? (
          <section
            key={i}
            className={`${styles.preview} ${styles.previewAuto}`}
          >
            <div className={styles.previewWrapper}>
              <img src={section.src} alt={section.alt || ""} loading="lazy" />
            </div>
          </section>
        ) : (
          <InfoSection
            key={i}
            title={section.title}
            blocks={section.blocks}
            isLast={i === lastInfoIndex}
          />
        ),
      )}

      <section className={styles.next}>
        <div className={styles.nextNav}>
          <SectionNav left="Up Next" right={`${next.year}`} />
        </div>

        <Link href={`/work/${next.slug}`}>
          <Copy>
            <h1>
              {next.shortName}
              <Callout
                className={styles.callout}
                label="Next project"
                rotation={-12}
                top="0em"
                left="0.25em"
                variant={2}
              />
            </h1>
          </Copy>
        </Link>

        <div className={styles.nextFooter}>
          <SectionFooter
            left={<Link href="/work">Back To All Work</Link>}
            right={next.tags.join(" / ")}
          />
        </div>
      </section>
    </main>
  );
}
