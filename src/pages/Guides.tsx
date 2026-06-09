import React from "react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";

import { useLanguage } from "@/lib/LanguageContext";
import { useSeoMeta } from "@/lib/useSeoMeta";

export default function Guides() {
  const { pt } = useLanguage();
  const { guides } = pt;
  useSeoMeta(guides.pageTitle, guides.metaDescription);

  return (
    <Layout>
      {/* Hero */}
      <section
        className="relative min-h-[55vh] flex items-center justify-center text-white overflow-hidden"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}gallery/mdina-aerial.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        <div className="relative text-center px-4 max-w-3xl mx-auto pt-24">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5"
          >
            {guides.hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/85 text-lg"
          >
            {guides.hero.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Anchor nav */}
      <div className="sticky top-[60px] z-30 bg-background/95 backdrop-blur border-b border-border shadow-sm">
        <div className="container mx-auto px-4 md:px-6">
          <nav className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {guides.destinations.map((d) => (
              <a
                key={d.id}
                href={`#${d.id}`}
                className="shrink-0 text-sm font-medium px-4 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
              >
                {d.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Destination Sections */}
      {guides.destinations.map((dest, i) => (
        <section
          key={dest.id}
          id={dest.id}
          className={`py-16 md:py-24 ${i % 2 === 0 ? "bg-background" : "bg-muted/30"}`}
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
              {/* Text */}
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={i % 2 !== 0 ? "lg:order-2" : ""}
              >
                <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-2">{dest.tagline}</p>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">{dest.name}</h2>
                <div className="w-12 h-1 bg-accent mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-7">{dest.description}</p>
                <div className="space-y-2 mb-6">
                  {dest.highlights.map((h, j) => (
                    <div key={j} className="flex items-start gap-2 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                      <span className="text-foreground/80">{h}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-accent/5 border border-accent/20 rounded-xl px-5 py-4 text-sm text-foreground/80 leading-relaxed">
                  {dest.tip}
                </div>
              </motion.div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? 24 : -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`rounded-2xl overflow-hidden shadow-lg ${i % 2 !== 0 ? "lg:order-1" : ""}`}
              >
                <img
                  src={`${import.meta.env.BASE_URL}${dest.image}`}
                  alt={dest.name}
                  className="w-full h-72 md:h-96 object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>
      ))}

    </Layout>
  );
}
