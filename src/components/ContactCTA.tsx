import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { MessageCircle, Mail } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function ContactCTA() {
  const { pt } = useLanguage();
  const { cta } = pt;

  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        backgroundImage: `url(${import.meta.env.BASE_URL}gallery/grand-harbour.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-primary/80" />
      <div className="relative container mx-auto px-4 md:px-6 text-center text-primary-foreground">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">{cta.title}</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6" />
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-10 text-base md:text-lg">
            {cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/PLACEHOLDER"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1da851] transition-colors shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              {cta.whatsapp}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-primary font-semibold text-sm hover:bg-white/90 transition-colors shadow-lg"
            >
              <Mail className="w-5 h-5" />
              {cta.contactBtn}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
