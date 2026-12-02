"use client";

import { useEffect, useState } from "react";
import styles from "./Toc.module.css";

export interface TocItem {
  id: string;
  text: string;
}

/**
 * Table of contents.
 * - "sidebar" (desktop): sticky card with a reading-progress bar and an
 *   active-section rail that follows the reader.
 * - "inline" (tablet/phone): a collapsible "On this page" box above the
 *   article, since the sidebar is hidden there.
 */
export function Toc({ items, variant = "sidebar" }: { items: TocItem[]; variant?: "sidebar" | "inline" }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (variant !== "sidebar") return;
    const headings = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!headings.length) return;

    function onScroll() {
      // Active = last heading that has scrolled past the reading line.
      const line = 140;
      let current = headings[0].id;
      for (const h of headings) {
        if (h.getBoundingClientRect().top - line <= 0) current = h.id;
      }
      setActive(current);
      const article = headings[0].closest("article");
      if (article) {
        const r = article.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        setProgress(total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1);
      }
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items, variant]);

  if (items.length < 2) return null;

  if (variant === "inline") {
    return (
      <details className={styles.inline}>
        <summary className={styles.inlineSummary}>
          On this page <span className={styles.count}>{items.length} sections</span>
        </summary>
        <ol className={styles.inlineList}>
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.text}</a>
            </li>
          ))}
        </ol>
      </details>
    );
  }

  return (
    <nav className={styles.toc} aria-label="Table of contents">
      <div className={styles.head}>
        <p className={styles.title}>On this page</p>
        <span className={styles.pct}>{Math.round(progress * 100)}%</span>
      </div>
      <div className={styles.bar} aria-hidden>
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <ol className={styles.list}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`${styles.link} ${active === item.id ? styles.active : ""}`}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
      <a href="#top" className={styles.top} onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
        Back to top
      </a>
    </nav>
  );
}
