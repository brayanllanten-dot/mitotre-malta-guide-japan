import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const BASE = import.meta.env.BASE_URL;
const G = `${BASE}gallery/`;

const PHOTO_SRCS = [
  `${G}grand-harbour.jpg`,    `${G}blue-grotto-sunset.jpg`, `${G}valletta-balconies.jpg`,
  `${G}stjohns-interior.jpg`, `${G}dingli-aerial.jpg`,       `${G}mdina-aerial.jpg`,
  `${G}marsaxlokk.jpg`,       `${G}mdina-alley.jpg`,         `${G}hypogeum.jpg`,
  `${G}mosta-exterior.jpg`,   `${G}blue-grotto-wide.jpg`,    `${G}mnajdra.jpg`,
  `${G}hagar-qim.jpg`,        `${G}mosta-interior.jpg`,      `${G}rabat.jpg`,
  `${G}fort.jpg`,             `${G}dingli-close.jpg`,        `${G}church.jpg`,
];

function LazyImage({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="w-full h-full relative bg-muted/40">
      {!loaded && <div className="absolute inset-0 bg-muted/60 animate-pulse" />}
      <img
        src={src}
        alt={alt}
        className={`${className} transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

export default function Gallery() {
  const { t } = useLanguage();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(
    () => setLightbox((i) => (i !== null ? (i - 1 + PHOTO_SRCS.length) % PHOTO_SRCS.length : null)),
    []
  );
  const next = useCallback(
    () => setLightbox((i) => (i !== null ? (i + 1) % PHOTO_SRCS.length : null)),
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, close, prev, next]);

  const photos = PHOTO_SRCS.map((src, i) => ({
    src,
    caption: t.gallery.photos[i]?.caption ?? "",
  }));

  return (
    <section id="gallery" className="py-14 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-14"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4">{t.gallery.title}</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-foreground/80 max-w-2xl mx-auto">{t.gallery.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.07 }}
              className="relative overflow-hidden rounded-xl cursor-pointer group aspect-[4/3]"
              onClick={() => setLightbox(i)}
            >
              <LazyImage
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors duration-300 flex items-end p-4">
                <div className="translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-2">
                  <ZoomIn className="text-white w-4 h-4 shrink-0" />
                  <span className="text-white text-sm font-medium leading-snug drop-shadow">
                    {photo.caption}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-foreground/40 mt-6 tracking-wide">
          {t.gallery.copyright}
        </p>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4"
            onClick={close}
          >
            <button
              className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
              onClick={close}
            >
              <X size={24} />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft size={28} />
            </button>
            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22 }}
              className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[lightbox].src}
                alt={photos[lightbox].caption}
                className="max-w-full max-h-[76vh] object-contain rounded-xl shadow-2xl"
              />
              <p className="mt-4 text-white/90 text-sm font-medium">{photos[lightbox].caption}</p>
              <p className="text-white/35 text-xs mt-1">
                {lightbox + 1} / {photos.length} &nbsp;·&nbsp; © viewingmalta.com
              </p>
            </motion.div>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
