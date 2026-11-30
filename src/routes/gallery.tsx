import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { gallery } from "../data/gallery";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Prem Dusara" },
      { name: "description", content: "Photographs and stills by filmmaker Prem Dusara." },
      { property: "og:title", content: "Gallery — Prem Dusara" },
      { property: "og:description", content: "Photographs and stills by filmmaker Prem Dusara." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [index, setIndex] = useState(0);
  const n = gallery.length;
  const prev = useCallback(() => setIndex((i) => (i - 1 + n) % n), [n]);
  const next = useCallback(() => setIndex((i) => (i + 1) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  const img = gallery[index]!;
  return (
    <section aria-label="Image gallery" className="relative flex h-svh w-full items-center justify-center bg-paper px-(--page-padding) pb-10 pt-(--header-total-height)">
      <button type="button" onClick={prev} aria-label="Previous image" className="absolute inset-y-0 left-0 z-10 w-1/2 cursor-w-resize" />
      <button type="button" onClick={next} aria-label="Next image" className="absolute inset-y-0 right-0 z-10 w-1/2 cursor-e-resize" />
      <div className="pointer-events-none flex h-full w-full flex-col items-center justify-center gap-8">
        <div className="relative flex h-[64vh] w-full items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.img
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="max-h-full max-w-full object-contain"
            />
          </AnimatePresence>
        </div>
        <p aria-live="polite" className="text-xs tracking-[0.1em] text-ink">
          [{index + 1}/{n}]
        </p>
      </div>
      {gallery.map((g) => (
        <link key={g.src} rel="prefetch" as="image" href={g.src} />
      ))}
    </section>
  );
}
