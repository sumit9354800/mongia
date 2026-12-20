"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PLACEHOLDER_BG } from "@/lib/placeholders";
import type { GalleryItem } from "@/content/site";
import { ChevronLeftIcon, ChevronRightIcon, ImageIcon, XIcon } from "@/components/icons";


/**
 * Native <dialog> lightbox (showModal → built-in focus trap + Esc).
 * Tiles are server-rendered buttons; this island listens for clicks on them.
 */
export function GalleryLightbox({ items, gridId }: { items: GalleryItem[]; gridId: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [index, setIndex] = useState(0);
  const count = items.length;

  const close = useCallback(() => {
    const d = dialogRef.current;
    if (d?.open) d.close();
  }, []);

  const go = useCallback((dir: 1 | -1) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const grid = document.getElementById(gridId);
    const dialog = dialogRef.current;
    if (!grid || !dialog) return;

    const onClick = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-gallery-index]");
      if (!btn) return;
      const i = Number(btn.dataset.galleryIndex);
      if (!Number.isFinite(i)) return;
      opener.current = btn;
      setIndex(i);
      try {
        if (typeof dialog.showModal === "function") {
          dialog.showModal();
          document.documentElement.classList.add("scroll-lock");
        }
      } catch {
        /* dialog unsupported: tiles stay visible, nothing breaks */
      }
    };
    const onClose = () => {
      document.documentElement.classList.remove("scroll-lock");
      opener.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    // Click on the backdrop closes
    const onDialogClick = (e: MouseEvent) => {
      if (e.target === dialog) close();
    };

    grid.addEventListener("click", onClick);
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("click", onDialogClick);
    return () => {
      grid.removeEventListener("click", onClick);
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("click", onDialogClick);
      document.documentElement.classList.remove("scroll-lock");
    };
  }, [gridId, go, close]);

  const item = items[index];
  const btn =
    "flex size-12 items-center justify-center rounded-full bg-white text-dark shadow-lg focus-visible:outline-brand-yellow";

  return (
    <dialog ref={dialogRef} className="lightbox on-dark" aria-labelledby="lightbox-caption">
      {item ? (
        <div className="p-3">
          <div className="relative overflow-hidden rounded-[18px] bg-dark">
            {item.src && item.width && item.height ? (
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 1024px) 960px, 92vw"
                className="mx-auto h-auto max-h-[75vh] w-auto"
              />
            ) : (
              <div
                className="flex aspect-[4/3] items-center justify-center"
                style={{ backgroundImage: PLACEHOLDER_BG[index % PLACEHOLDER_BG.length] }}
                role="img"
                aria-label={item.alt}
              >
                <span className="flex size-16 items-center justify-center rounded-full bg-white/90 text-dark">
                  <ImageIcon size={30} />
                </span>
              </div>
            )}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <button type="button" className={btn} onClick={() => go(-1)} aria-label="Pichhli photo">
              <ChevronLeftIcon />
            </button>
            <p id="lightbox-caption" className="text-center font-heading font-semibold" aria-live="polite">
              {item.label} <span className="font-sans text-sm font-normal text-white/75">({index + 1}/{count})</span>
            </p>
            <button type="button" className={btn} onClick={() => go(1)} aria-label="Agli photo">
              <ChevronRightIcon />
            </button>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Gallery band karein"
            className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-dark/85 text-white"
          >
            <XIcon />
          </button>
        </div>
      ) : null}
    </dialog>
  );
}
