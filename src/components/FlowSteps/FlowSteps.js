"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import Copy from "@/components/Copy/Copy";
import styles from "./FlowSteps.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MOBILE_BREAKPOINT = 1000;
// Scroll distance per step, in viewport heights.
const STEP_SCROLL = 0.8;

const pad = (n) => String(n).padStart(2, "0");

// Pinned scroll story: the step list on the left advances as you scroll,
// and the matching screen swaps in on the right.
export default function FlowSteps({ title, intro, steps }) {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const fillRef = useRef(null);
  const [active, setActive] = useState(0);
  // null until measured: the pin must never be created before we know the
  // viewport, or on phones it leaves a tall empty pin-spacer behind.
  const [isMobile, setIsMobile] = useState(null);

  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useGSAP(
    () => {
      if (isMobile !== false) return;
      const section = sectionRef.current;
      if (!section) return;

      const count = steps.length;

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * STEP_SCROLL * count}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        scrub: true,
        onUpdate: (self) => {
          const index = Math.min(count - 1, Math.floor(self.progress * count));
          setActive((prev) => (prev === index ? prev : index));
          if (fillRef.current) {
            fillRef.current.style.transform = `scaleY(${self.progress})`;
          }
        },
      });

      triggerRef.current = trigger;

      // Lazy images above this section load after the pin is measured and
      // push the page down, leaving the pin spacer exposed as an empty
      // (black) block. Re-measure whenever the page height changes.
      let refreshTimer;
      let lastHeight = document.body.scrollHeight;
      const observer = new ResizeObserver(() => {
        const height = document.body.scrollHeight;
        if (height === lastHeight) return;
        lastHeight = height;
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      observer.observe(document.body);

      const onLoad = (e) => {
        if (e.target.tagName === "IMG") {
          clearTimeout(refreshTimer);
          refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
        }
      };
      document.addEventListener("load", onLoad, true);

      return () => {
        observer.disconnect();
        document.removeEventListener("load", onLoad, true);
        clearTimeout(refreshTimer);
        trigger.kill();
        triggerRef.current = null;
      };
    },
    { scope: sectionRef, dependencies: [isMobile, steps.length] },
  );

  // Clicking a step scrolls to the middle of that step's range.
  const goTo = (index) => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const range = trigger.end - trigger.start;
    const target = trigger.start + range * ((index + 0.5) / steps.length);
    if (lenis) lenis.scrollTo(target, { duration: 1.1 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  if (isMobile) {
    return (
      <section className={styles.mobile}>
        <div className={styles.mobileHead}>
          <h3 className={styles.title}>{title}</h3>
          {intro && <p className={styles.intro}>{intro}</p>}
        </div>
        <ol className={styles.mobileList}>
          {steps.map((step, i) => (
            <li key={step.label} className={styles.mobileStep}>
              <p className={`mono sm ${styles.no}`}>Step {pad(i + 1)}</p>
              <p className={styles.label}>{step.label}</p>
              <p className={styles.text}>{step.text}</p>
              <div className={styles.mobileShot}>
                <img src={step.src} alt={step.label} loading="lazy" />
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section className={styles.flow} ref={sectionRef}>
      <div className={styles.inner}>
        <div className={styles.side}>
          <div className={styles.head}>
            <Copy>
              <h3 className={styles.title}>{title}</h3>
            </Copy>
            {intro && <p className={styles.intro}>{intro}</p>}
          </div>

          <div className={styles.listWrap}>
            <div className={styles.rail} aria-hidden="true">
              <span className={styles.fill} ref={fillRef} />
            </div>

            <ol className={styles.list}>
              {steps.map((step, i) => (
                <li
                  key={step.label}
                  className={`${styles.step} ${
                    i === active ? styles.stepActive : ""
                  } ${i < active ? styles.stepDone : ""}`}
                >
                  <button
                    type="button"
                    className={styles.stepButton}
                    onClick={() => goTo(i)}
                  >
                    <span className={`mono sm ${styles.no}`}>
                      Step {pad(i + 1)}
                    </span>
                    <span className={styles.label}>{step.label}</span>
                    <span className={styles.textWrap}>
                      <span className={styles.text}>{step.text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className={styles.stage}>
          <div className={styles.screen}>
            {steps.map((step, i) => (
              <img
                key={step.label}
                src={step.src}
                alt={step.label}
                className={`${styles.shot} ${
                  i === active ? styles.shotActive : ""
                } ${i < active ? styles.shotPast : ""}`}
              />
            ))}
          </div>
          <p className={`mono sm ${styles.counter}`}>
            {pad(active + 1)} / {pad(steps.length)}
          </p>
        </div>
      </div>
    </section>
  );
}
