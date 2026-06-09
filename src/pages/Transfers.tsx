import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Layout from "@/components/Layout";

import { useLanguage } from "@/lib/LanguageContext";
import { useSeoMeta } from "@/lib/useSeoMeta";

export default function Transfers() {
  const { pt } = useLanguage();
  const { transfers } = pt;
  useSeoMeta(transfers.pageTitle, transfers.metaDescription);

  return (
    <Layout>
      {/* Hero */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center text-white overflow-hidden"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}gallery/grand-harbour.jpg)`,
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
            {transfers.hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/85 text-lg"
          >
            {transfers.hero.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Airport Transfer Service */}
      <section className="py-14 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">{transfers.airportTitle}</h2>
              <div className="w-12 h-1 bg-accent mb-6" />
              <p className="text-muted-foreground leading-relaxed mb-8">{transfers.airportDesc}</p>
              <ul className="space-y-3">
                {transfers.airportAdvantages.map((adv, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-foreground/80">
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    {adv}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-lg"
            >
              <img
                src={`${import.meta.env.BASE_URL}gallery/fort.jpg`}
                alt="Malta"
                className="w-full h-64 md:h-80 object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Island Transport Guide */}
      <section className="py-14 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">{transfers.islandTitle}</h2>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {transfers.islandOptions.map((opt, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card rounded-2xl p-7 border border-border hover:shadow-sm transition-shadow"
              >
                <h3 className="font-bold text-lg mb-3">{opt.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{opt.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gozo Ferry */}
      <section className="py-14 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">{transfers.ferryTitle}</h2>
            <div className="w-16 h-1 bg-accent mb-6" />
            <p className="text-primary-foreground/80 leading-relaxed mb-8">{transfers.ferryDesc}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {transfers.ferryTips.map((tip, i) => (
                <li
                  key={i}
                  className="bg-white/10 rounded-xl px-5 py-3 text-sm text-primary-foreground/90"
                >
                  {tip}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

    </Layout>
  );
}
