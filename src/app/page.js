"use client";

// Home v2, same order as the reference portfolio:
// Positioning intro (hero) → Selected work (all projects)
// → Experience → Contact → Closing CTA (Playground teaser + Testimonials hidden).

import { useEffect } from "react";
import { useLenis } from "lenis/react";
import HomeHero from "@/components/HomeHero/HomeHero";
import WorkDeck from "@/components/WorkDeck/WorkDeck";
import { PROJECTS } from "@/data/projects";
import CareersList from "@/components/CareersList/CareersList";
import ClosingCta from "@/components/ClosingCta/ClosingCta";
import ContactCards from "@/components/ContactCards/ContactCards";
import { WORK_EXPERIENCE } from "@/data/profile";
import styles from "./page.module.css";

const EXPERIENCE_ROWS = WORK_EXPERIENCE.map((item) => ({
  name: item.role,
  type: item.place,
  location: item.time,
  label: item.time.includes("Now") ? "Now" : "",
}));

export default function Home() {
  const lenis = useLenis();

  // /#work and /#contact: Lenis drives the scroll and the pinned sections
  // add height after load, so the browser's own jump lands in the wrong
  // place. Scroll with Lenis instead, both on arrival and on menu clicks.
  // Links to plain "/" (logo, footer Work) scroll back to the top.
  useEffect(() => {
    if (!lenis) return;

    const scrollToHash = (hash, immediate) => {
      const el = hash && document.querySelector(hash);
      if (el) lenis.scrollTo(el, { immediate, duration: 1.4 });
    };

    // A reload always starts at the hero: stop the browser from restoring
    // the old scroll position (it would land mid-way through a pinned
    // section, which then renders blank).
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    // Arriving from another page with a hash (e.g. "Back To Selected Work"):
    // scroll there once the pins have measured themselves, but drop the hash
    // from the URL so a later reload goes back to the top.
    const arrivalHash = window.location.hash;
    if (arrivalHash) history.replaceState(history.state, "", "/");
    else lenis.scrollTo(0, { immediate: true, force: true });
    const t = setTimeout(() => scrollToHash(arrivalHash, true), 800);

    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== "/") return;
      e.preventDefault();
      e.stopPropagation();
      // Plain "/" (logo, footer "Work") → jump straight back to the hero.
      // Instant on purpose: a smooth scroll would replay every pinned
      // section (work deck, etc.) on the way up.
      if (!url.hash) {
        history.replaceState(null, "", "/");
        lenis.scrollTo(0, { immediate: true, force: true });
        return;
      }
      // Keep the URL clean ("/" not "/#work") so reloading starts at the top.
      history.replaceState(history.state, "", "/");
      scrollToHash(url.hash, false);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      clearTimeout(t);
      document.removeEventListener("click", onClick, true);
    };
  }, [lenis]);

  return (
    <main className={styles.page}>
      <HomeHero />
      <WorkDeck projects={PROJECTS} />
      <CareersList heading="Experience" items={EXPERIENCE_ROWS} compact />
      {/* Playground teaser hidden for now — every project now lives in the WorkDeck above. */}
      {/* Testimonials hidden for now — re-add <Testimonials items={TESTIMONIALS} … /> when you have real quotes. */}
      <ContactCards />
      <ClosingCta />
    </main>
  );
}
