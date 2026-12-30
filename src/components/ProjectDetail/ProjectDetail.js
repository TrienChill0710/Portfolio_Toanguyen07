"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Copy from "@/components/Copy/Copy";
import FlowSteps from "@/components/FlowSteps/FlowSteps";
import SectionNav from "@/components/SectionNav/SectionNav";
import SectionFooter from "@/components/SectionFooter/SectionFooter";
import { getProject, getOtherProjects } from "@/data/projects";
import styles from "./ProjectDetail.module.css";

// Copy clones a single child, so never hand it a one-item array.
function single(nodes) {
  return nodes.length === 1 ? nodes[0] : nodes;
}

// Phone screenshots (narrow + tall) are capped in height and centred so
// they don't fill the viewport; everything else spans the column.
function isPhoneShot(img) {
  return (
    img.naturalWidth > 0 &&
    img.naturalWidth < 1000 &&
    img.naturalHeight > img.naturalWidth * 1.3
  );
}

// Cut-out images (transparent corner, e.g. phone mockups) must not get a
// card frame: it would draw a box around empty space.
function isCutout(img) {
  if (!/\.png$/i.test(img.currentSrc || img.src)) return false;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, 4, 4, 0, 0, 1, 1);
    return ctx.getImageData(0, 0, 1, 1).data[3] < 50;
  } catch {
    return false;
  }
}

function Figure({ src, alt, maxWidth }) {
  const imgRef = useRef(null);
  const [phone, setPhone] = useState(false);
  const [cutout, setCutout] = useState(false);

  const measure = (img) => {
    setPhone(isPhoneShot(img));
    setCutout(isCutout(img));
  };

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth) measure(img);
  }, [src]);

  return (
    <figure
      className={`${styles.figure} ${phone ? styles.figurePhone : ""} ${
        cutout ? styles.figureCutout : ""
      }`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt || ""}
        style={maxWidth ? { maxWidth } : undefined}
        loading="lazy"
        onLoad={(e) => measure(e.currentTarget)}
      />
    </figure>
  );
}

// A module screenshot. Until the file exists in public/, show a dashed slot
// naming the file to add, so dropping the image in is all it takes.
function ModuleShot({ item }) {
  const [missing, setMissing] = useState(!item.src);
  const ref = useRef(null);
  // The image may have failed before hydration, when onError wasn't attached.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setMissing(true);
  }, []);
  if (missing) {
    return (
      <div className={styles.shotSlot}>
        <p className="mono sm">Screenshot · {item.src?.split("/").pop() || "—"}</p>
      </div>
    );
  }
  return (
    <figure className={styles.shot}>
      <img
        ref={ref}
        src={item.src}
        alt={item.name}
        loading="lazy"
        onError={() => setMissing(true)}
      />
    </figure>
  );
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
      return <Figure src={block.src} alt={block.alt} maxWidth={block.maxWidth} />;

    // 01. 02. 03. — numbered points, each optionally with a screenshot.
    case "numbered":
      return (
        <ol className={styles.numbered}>
          {block.items.map((item, i) => (
            <li key={item.title} className={styles.numberedItem}>
              <p className={`mono sm ${styles.numberedNo}`}>
                {String(i + 1).padStart(2, "0")}.
              </p>
              <div className={styles.numberedBody}>
                <p className={styles.numberedTitle}>{item.title}</p>
                {item.text && <p>{item.text}</p>}
                {item.src && <Figure src={item.src} alt={item.title} />}
              </div>
            </li>
          ))}
        </ol>
      );

    // My role: a process, phase label + step + who it was reviewed with.
    case "steps":
      return (
        <ol className={styles.steps}>
          {block.items.map((item, i) => (
            <li key={item.title} className={styles.step}>
              <div className={styles.stepHead}>
                <p className="mono sm">{String(i + 1).padStart(2, "0")}</p>
                <p className={`mono sm ${styles.stepPhase}`}>{item.phase}</p>
              </div>
              <p className={styles.numberedTitle}>{item.title}</p>
              <p>{item.text}</p>
              {item.with && (
                <ul className={styles.chips}>
                  {item.with.map((who) => (
                    <li key={who} className="mono sm">
                      {who}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      );

    // Platform map / showcase. `highlight` items (the USP) get a large
    // accent card; the rest sit in a grid. With `showImages`, every card
    // shows its screen, or a dashed "add screenshot" slot until it exists.
    case "modules": {
      const lead = block.items.filter((item) => item.highlight);
      const rest = block.items.filter((item) => !item.highlight);
      const card = (item) => (
        <li
          key={item.name}
          className={`${styles.module} ${item.highlight ? styles.moduleLead : ""}`}
        >
          {block.showImages && <ModuleShot item={item} />}
          {item.label && (
            <p className={`mono sm ${styles.moduleLabel}`}>{item.label}</p>
          )}
          <p className={styles.moduleName}>{item.name}</p>
          {item.text && <p className={styles.moduleText}>{item.text}</p>}
        </li>
      );
      return (
        <div className={styles.modules}>
          {lead.length > 0 && (
            <ul className={styles.moduleLeadGrid}>{lead.map(card)}</ul>
          )}
          {block.restTitle && rest.length > 0 && (
            <p className={`mono sm ${styles.moduleGroup}`}>{block.restTitle}</p>
          )}
          {rest.length > 0 && (
            <ul
              className={`${styles.moduleGrid} ${block.showImages ? styles.moduleGridShots : ""}`}
            >
              {rest.map(card)}
            </ul>
          )}
        </div>
      );
    }

    // Process timeline: phases left → right on one line, each with how long
    // it took and what it produced. Empty fields show a dash to fill later.
    case "timeline":
      return (
        <ol
          className={styles.timeline}
          style={{ "--cols": block.items.length }}
        >
          {block.items.map((item, i) => (
            <li key={item.phase} className={styles.timelineItem}>
              <span className={styles.timelineDot} aria-hidden="true" />
              <p className={`mono sm ${styles.timelineNo}`}>
                {String(i + 1).padStart(2, "0")} · {item.duration || "—"}
              </p>
              <p className={styles.timelinePhase}>{item.phase}</p>
              <p className={styles.timelineOutput}>{item.output || "—"}</p>
            </li>
          ))}
        </ol>
      );

    // Local-draft reminder: content you still have to write yourself.
    case "todo":
      return (
        <div className={styles.todo}>
          <p className="mono sm">✎ TODO</p>
          <p>{block.text}</p>
        </div>
      );

    case "sequence":
      return (
        <ol className={styles.sequence}>
          {block.images.map((image, i) => (
            <li key={image.src} className={styles.sequenceItem}>
              {i > 0 && (
                <svg
                  className={styles.sequenceArrow}
                  viewBox="0 0 24 56"
                  aria-hidden="true"
                >
                  <path
                    d="M12 0v38"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="1 8"
                    fill="none"
                  />
                  <path
                    d="M3 38l9 12 9-12"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              )}
              <Figure src={image.src} alt={image.alt} />
            </li>
          ))}
        </ol>
      );

    case "gallery":
      return (
        <div
          className={styles.gallery}
          style={{ "--cols": block.images.length }}
        >
          {block.images.map((image) => (
            <figure key={image.src} className={styles.galleryItem}>
              <img src={image.src} alt={image.alt || ""} loading="lazy" />
            </figure>
          ))}
        </div>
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

const DECISION_ROWS = [
  ["tension", "The tension"],
  ["decision", "The decision"],
  ["why", "Why"],
  ["principle", "Core principle"],
  ["tradeoff", "Trade-off"],
  ["evidence", "Evidence"],
];

// Key decisions: a jump bar, then one block per decision that always reads
// Tension → Decision → Why → Principle → Trade-off → Evidence.
function DecisionsSection({ title, items }) {
  return (
    <section className={styles.decisions}>
      <div className={`container ${styles.decisionsHead}`}>
        <Copy>
          <h3>{title}</h3>
        </Copy>
        <nav className={styles.jump} aria-label="Jump to decision">
          {items.map((item, i) => (
            <a key={item.id} href={`#${item.id}`} className={styles.jumpLink}>
              <span className={styles.jumpNo}>
                Decision {String(i + 1).padStart(2, "0")}
              </span>
              <span className={styles.jumpTitle}>{item.title}</span>
            </a>
          ))}
        </nav>
      </div>

      {items.map((item, i) => (
        <article key={item.id} id={item.id} className={styles.decision}>
          <div className={`container ${styles.infoInner}`}>
            <div className={styles.col}>
              <div className={styles.decisionLabel}>
                <p className="mono sm">
                  Decision {String(i + 1).padStart(2, "0")}
                </p>
                <Copy>
                  <h3>{item.title}</h3>
                </Copy>
              </div>
            </div>
            <div className={styles.col}>
              {DECISION_ROWS.filter(([key]) => item[key]).map(([key, label]) => (
                <div key={key} className={styles.decisionRow}>
                  <p className={`mono sm ${styles.rowLabel}`}>{label}</p>
                  {key === "principle" ? (
                    <p className={styles.principle}>{item.principle}</p>
                  ) : (
                    item[key].map((block, j) => <Block key={j} block={block} />)
                  )}
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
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
  const others = getOtherProjects(slug);
  if (!project) return null;

  const sections = [
    { title: "Overview", blocks: project.intro.map((text) => ({ type: "text", text })) },
    ...project.sections,
  ];
  const lastInfoIndex = sections.findLastIndex((s) => !s.type);
  const lead = project.tagline || project.summary;

  return (
    <main className={styles.page}>
      <section
        className={styles.hero}
        style={{ "--hero-bg": project.hoverColor }}
      >
        <div className={styles.col}>
          <div className={styles.heroImg}>
            <div className={styles.heroImgWrapper}>
              <img src={project.thumbnail} alt={project.name} />
            </div>
          </div>
        </div>

        <div className={styles.col}>
          <div className={`container ${styles.heroContent}`}>
            <div className={styles.pageTitle}>
              <Copy animateOnScroll={false} delay={1.125}>
                <h3>{project.name}</h3>
              </Copy>
              <Copy animateOnScroll={false} delay={1.2}>
                <p className={`md ${styles.tagline}`}>{lead}</p>
              </Copy>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mono sm ${styles.live}`}
                >
                  Live product ↗
                </a>
              )}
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
                  <p className="mono sm">Company</p>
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
                <Copy animateOnScroll={false} delay={1.45}>
                  <p className="mono sm">Industry</p>
                </Copy>
                <Copy animateOnScroll={false} delay={1.5}>
                  <p className="lg">{project.industry || project.tags[0]}</p>
                </Copy>
              </div>
            </div>
          </div>
        </div>
      </section>

      {sections.map((section, i) =>
        section.type === "flow" ? (
          <FlowSteps
            key={i}
            title={section.title}
            intro={section.intro}
            steps={section.steps}
          />
        ) : section.type === "decisions" ? (
          <DecisionsSection
            key={i}
            title={section.title}
            items={section.items}
          />
        ) : section.type === "preview" ? (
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
          <SectionNav left="Up Next" right="Case Studies" />
        </div>

        <div className={styles.nextBody}>
          <Copy>
            <h3 className={styles.nextTitle}>See More</h3>
          </Copy>

          <ul className={styles.nextGrid}>
            {others.map((item, i) => (
              <li key={item.slug}>
                <Link
                  href={`/work/${item.slug}`}
                  className={styles.nextCard}
                  style={{ "--accent": item.hoverColor || item.color }}
                >
                  <div className={styles.nextThumb}>
                    <img src={item.thumbnail} alt={item.name} loading="lazy" />
                    {i === 0 && (
                      <span className={styles.nextBadge}>Next project</span>
                    )}
                  </div>
                  <div className={styles.nextMeta}>
                    <p className="mono sm">
                      no.{String(item.no).padStart(2, "0")}
                    </p>
                    <p className="mono sm">{item.year}</p>
                  </div>
                  <p className={styles.nextName}>{item.name}</p>
                  <p className={`mono sm ${styles.nextTags}`}>
                    {item.tags.join(" · ")}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.nextFooter}>
          <SectionFooter
            left={<Link href="/#work">Back To Selected Work</Link>}
            right={<Link href="/#contact">Contact</Link>}
          />
        </div>
      </section>
    </main>
  );
}
