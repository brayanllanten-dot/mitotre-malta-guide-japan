import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export default function History() {
  const { t } = useLanguage();

  return (
    <section id="history" className="py-14 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4">{t.history.title}</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-foreground/80 max-w-2xl mx-auto">{t.history.subtitle}</p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2"></div>
          <div className="space-y-12">
            {t.history.events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-start md:items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="absolute left-[15px] md:left-1/2 w-4 h-4 rounded-full bg-accent -translate-x-1/2 mt-1.5 md:mt-0 z-10 border-2 border-background"></div>
                <div className="ml-10 md:ml-0 md:w-1/2 p-4 md:p-8">
                  <div className={`bg-card p-6 rounded-xl shadow-sm border border-card-border hover:shadow-md transition-shadow ${index % 2 === 0 ? "md:mr-8" : "md:ml-8"}`}>
                    <span className="text-sm font-bold text-accent tracking-wider block mb-2">{event.period}</span>
                    <h3 className="text-xl font-bold text-foreground mb-3">{event.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
