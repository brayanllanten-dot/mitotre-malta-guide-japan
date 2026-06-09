import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const SITE_IMAGES = [
  "valletta.jpg", "stjohns.jpg", "gallery/blue-grotto.jpg", "gallery/hagar-qim.jpg",
  "popeye.jpg", "marsaxlokk.jpg", "mdina.jpg", "gallery/gozo-mgarr.jpg",
];

const ENGLISH_NAMES = [
  "Valletta", "St. John's Co-Cathedral", "Blue Grotto",
  "Hagar Qim Temples", "Popeye Village", "Marsaxlokk", "Mdina", "Gozo Island",
];

export default function TouristSites() {
  const { t } = useLanguage();
  const BASE = import.meta.env.BASE_URL;

  const sites = t.sites.items.map((item, i) => ({
    ...item,
    image: SITE_IMAGES[i],
    englishName: ENGLISH_NAMES[i],
  }));

  return (
    <section id="sites" className="py-14 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4">{t.sites.title}</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-foreground/80 max-w-2xl mx-auto">{t.sites.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sites.map((site, index) => (
            <motion.div
              key={site.englishName}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col h-full bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-card-border"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={`${BASE}${site.image}`}
                  alt={site.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-xl font-bold text-white mb-1">{site.name}</h3>
                  <p className="text-white/80 text-xs font-medium tracking-wider uppercase">{site.englishName}</p>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-accent/90 text-white text-xs font-semibold px-2 py-1 rounded-full">
                    {site.tag}
                  </span>
                </div>
              </div>
              <div className="p-5 flex-1">
                <p className="text-foreground/70 text-sm leading-relaxed">{site.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 md:mt-16 text-center"
        >
          <p className="text-foreground/70 text-base md:text-lg mb-6 max-w-2xl mx-auto">
            {t.tourCta.text}
          </p>
          <a
            href="https://www.veltra.com/jp/europe/malta/p/10256/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.tourCta.button}
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-base md:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            {t.tourCta.button}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
