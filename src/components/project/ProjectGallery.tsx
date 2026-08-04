"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuX, LuZoomIn } from "react-icons/lu";
import { FittedImage } from "@/components/ui/FittedImage";
import type { ProjectImage } from "@/lib/types";

type Props = {
  images: ProjectImage[];
};

/**
 * Image 1 is the large lead image; any further images sit below in a grid.
 * Clicking any image opens it in a lightbox, with arrow-key/click navigation
 * between the full set. Works for one image or many — nothing here assumes a
 * fixed count.
 */
export function ProjectGallery({ images }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const count = images.length;

  const close = useCallback(() => setOpenIndex(null), []);
  const showPrev = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i - 1 + count) % count));
  }, [count]);
  const showNext = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i + 1) % count));
  }, [count]);

  useEffect(() => {
    if (openIndex === null) return;

    // Lock the page behind the lightbox and send focus into it, restoring
    // both when it closes.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openIndex, close, showPrev, showNext]);

  const [main, ...rest] = images;
  const active = openIndex !== null ? images[openIndex] : null;

  return (
    <div className="flex flex-col gap-3">
      <GalleryThumb image={main} index={0} onOpen={setOpenIndex} priority />

      {rest.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {rest.map((image, i) => (
            <GalleryThumb key={image.src} image={image} index={i + 1} onOpen={setOpenIndex} />
          ))}
        </div>
      ) : null}

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          className="fixed inset-0 z-100 flex items-center justify-center bg-bg/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={close}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            aria-label="Close image"
            className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-text transition-colors duration-200 hover:border-accent sm:right-8 sm:top-8"
          >
            <LuX aria-hidden className="size-5" />
          </button>

          {count > 1 ? (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-lg border border-border bg-surface text-text transition-colors duration-200 hover:border-accent sm:left-8"
              >
                <LuChevronLeft aria-hidden className="size-5" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-lg border border-border bg-surface text-text transition-colors duration-200 hover:border-accent sm:right-8"
              >
                <LuChevronRight aria-hidden className="size-5" />
              </button>
              <span className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 font-mono text-xs text-muted sm:bottom-8">
                {(openIndex as number) + 1} / {count}
              </span>
            </>
          ) : null}

          <div
            className="relative aspect-[2938/1666] max-h-[85vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={active.src}
              alt={active.alt}
              fill
              sizes="(min-width: 1024px) 1024px, 90vw"
              quality={100}
              className="object-contain"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function GalleryThumb({
  image,
  index,
  onOpen,
  priority = false,
}: {
  image: ProjectImage;
  index: number;
  onOpen: (index: number) => void;
  priority?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Open image ${index + 1}: ${image.alt}`}
      className="group relative aspect-[2938/1666] w-full overflow-hidden rounded-2xl border border-border bg-surface-2"
    >
      <FittedImage
        src={image.src}
        alt={image.alt}
        sizes={index === 0 ? "(min-width: 896px) 896px, 100vw" : "(min-width: 640px) 30vw, 50vw"}
        priority={priority}
        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-bg/0 opacity-0 transition-[opacity,background-color] duration-200 group-hover:bg-bg/40 group-hover:opacity-100">
        <LuZoomIn aria-hidden className="size-6 text-text drop-shadow-lg" />
      </span>
    </button>
  );
}
