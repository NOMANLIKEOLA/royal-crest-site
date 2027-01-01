"use client";

import { useEffect, useRef, useState } from "react";
import s from "./Lightboxx.module.css";

interface Props {
  images: string[];
  alt: string;
  start: number;
  onClose: () => void;
}

export function Lightbox({ images, alt, start, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(start);
  const count = images.length;

  // Open as a modal, jump to the tapped photo, and stop the page scrolling behind it
  useEffect(() => {
    const dialog = dialogRef.current;
    const track = trackRef.current;
    if (!dialog || !track) return;
    if (!dialog.open) dialog.showModal();
    track.scrollLeft = start * track.clientWidth;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [start]);

  const go = (n: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = (n + count) % count;
    track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
  };

  // Arrow keys (Esc is handled by the dialog itself)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count]);

  // Keep the counter in step with swiping
  const onScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const next = Math.round(track.scrollLeft / track.clientWidth);
    setIndex(Math.min(count - 1, Math.max(0, next)));
  };

  return (
    <dialog ref={dialogRef} className={s.dialog} aria-label={`${alt} photos`} onClose={onClose}>
      <div ref={trackRef} className={s.track} onScroll={onScroll}>
        {images.map((src, n) => (
          <div
            key={src}
            className={s.slide}
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <img
              className={s.img}
              src={src}
              alt={`${alt}, photo ${n + 1} of ${count}`}
              draggable={false}
              loading={Math.abs(n - start) <= 1 ? "eager" : "lazy"}
              decoding="async"
            />
          </div>
        ))}
      </div>

      <div className={s.count} aria-live="polite">{index + 1} / {count}</div>

      <button type="button" className={s.close} onClick={onClose} aria-label="Close photos">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      {count > 1 && (
        <>
          <button type="button" className={`${s.nav} ${s.prev}`} onClick={() => go(index - 1)} aria-label="Previous photo">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className={`${s.nav} ${s.next}`} onClick={() => go(index + 1)} aria-label="Next photo">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      <div className={s.footer}>
        <p className={s.caption}>{alt}</p>
        {count > 1 && count <= 10 && (
          <div className={s.dots}>
            {images.map((src, n) => (
              <button
                key={src}
                type="button"
                className={s.dot}
                aria-label={`Go to photo ${n + 1}`}
                aria-current={n === index}
                onClick={() => go(n)}
              />
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}