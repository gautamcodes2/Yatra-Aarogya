"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, ImagesIcon } from "@/components/Icons";
import type { Photo } from "@/lib/photos";

/** How many photos to show before the "Show all" button. */
const INITIAL_COUNT = 9;

export function Gallery({ photos, title }: { photos: Photo[]; title: string }) {
  const [showAll, setShowAll] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);

  const shown = showAll ? photos : photos.slice(0, INITIAL_COUNT);
  const hiddenCount = photos.length - shown.length;

  const open = (index: number) => {
    setOpenIndex(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  );

  // Keep the dialog's open state in sync when it is closed with Esc.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setOpenIndex(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-[14px] border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-body">
        <ImagesIcon size={28} />
        <p className="font-semibold text-navy">Photos from this trek are coming soon</p>
      </div>
    );
  }

  const current = openIndex === null ? null : photos[openIndex];

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
        {shown.map((photo, i) => (
          <li key={photo.src} className={i === 0 ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-xl bg-slate-200"
              aria-label={`Open photo ${i + 1} of ${photos.length}: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={i === 0 ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 50vw, 25vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {(hiddenCount > 0 || showAll) && photos.length > INITIAL_COUNT && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-lg border border-navy bg-white px-5 font-semibold text-navy hover:bg-navy hover:text-white"
        >
          <ImagesIcon />
          {showAll ? "Show fewer photos" : `Show all ${photos.length} photos`}
        </button>
      )}

      <dialog
        ref={dialogRef}
        aria-label={`${title} photo gallery`}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchStartX.current = null;
        }}
      >
        {current && openIndex !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <span className="text-sm text-slate-300" aria-live="polite">
                {openIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close gallery"
                autoFocus
                className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <CloseIcon size={22} />
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
                loading="eager"
              />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                    className="absolute top-1/2 left-3 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/50 hover:bg-black/70"
                  >
                    <ArrowLeftIcon size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photo"
                    className="absolute top-1/2 right-3 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/50 hover:bg-black/70"
                  >
                    <ArrowRightIcon size={22} />
                  </button>
                </>
              )}
            </div>
            <p className="px-4 py-4 text-center text-sm text-slate-200">{current.alt}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
