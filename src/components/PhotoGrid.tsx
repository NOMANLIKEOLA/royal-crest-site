"use client";

import { useState, type ReactNode } from "react";
import { Lightbox } from "./Lightbox";
import s from "./PhotoGrid.module.css";

interface Props {
  images: string[];
  alt: string;
  fallback: ReactNode;
}

const SHOWN = 4; // one large photo + three small ones

export function PhotoGrid({ images, alt, fallback }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  if (images.length === 0) return <div className={s.empty}>{fallback}</div>;

  const shown = images.slice(0, SHOWN);
  const hidden = images.length - shown.length;

  return (
    <div className={s.wrap}>
      <div className={s.grid}>
        {shown.map((src, n) => (
          <button
            key={src}
            type="button"
            className={`${s.tile} ${n === 0 ? s.main : ""}`}
            onClick={() => setOpen(n)}
            aria-label={`View photo ${n + 1} of ${images.length} larger`}
          >
            <img className={s.photo} src={src} alt={`${alt}, photo ${n + 1} of ${images.length}`} loading="lazy" decoding="async" />
            {n === 0 && images.length > 1 && <span className={s.hint}>{images.length} photos</span>}
            {n === shown.length - 1 && hidden > 0 && <span className={s.overlay}>+{hidden}</span>}
          </button>
        ))}
      </div>

      {open !== null && <Lightbox images={images} alt={alt} start={open} onClose={() => setOpen(null)} />}
    </div>
  );
}