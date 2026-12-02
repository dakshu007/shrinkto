"use client";

import { useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import styles from "./YouTubeLite.module.css";

/**
 * Click-to-load YouTube embed. Shows the thumbnail and a play button, and only
 * loads YouTube's player (privacy-enhanced domain) after the visitor clicks,
 * so the homepage stays fast and sets no YouTube cookies on load.
 */
export function YouTubeLite({ id, title, posterTitle }: { id: string; title: string; posterTitle?: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={styles.frame}>
      {playing ? (
        <iframe
          className={styles.iframe}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className={styles.poster} onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
          <span className={styles.posterInner} aria-hidden>
            <span className={styles.posterMark}>
              <BrandMark size={22} />
            </span>
            <span className={styles.posterTitle}>{posterTitle ?? title}</span>
            <span className={styles.posterMeta}>0:30 · Watch on YouTube</span>
          </span>
          <span className={styles.play} aria-hidden>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
