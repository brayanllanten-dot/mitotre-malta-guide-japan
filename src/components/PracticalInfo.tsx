import React from "react";
import { motion } from "framer-motion";
import { Plane, Calendar, Euro, Languages, FileText } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const ICONS = [
  <Plane className="w-8 h-8 text-accent" />,
  <Calendar className="w-8 h-8 text-accent" />,
  <Euro className="w-8 h-8 text-accent" />,
  <Languages className="w-8 h-8 text-accent" />,
  <FileText className="w-8 h-8 text-accent" />,
];

export default function PracticalInfo() {
  const { t } = useLanguage();

  return (
    <section id="info" className="py-14 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">{t.info.title}</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">{t.info.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {t.info.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="mb-4">{ICONS[index]}</div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
