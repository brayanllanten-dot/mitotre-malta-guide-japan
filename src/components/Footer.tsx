import React from "react";
import { Link } from "wouter";
import { useLanguage } from "@/lib/LanguageContext";

export default function Footer() {
  const { t, pt } = useLanguage();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b border-white/10 pb-8 mb-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <img
              src={`${import.meta.env.BASE_URL}logo.avif`}
              alt="MITOTRE"
              className="h-10 w-auto object-contain brightness-0 invert opacity-90"
            />
            <p className="text-background/60 text-sm">{t.footer.tagline}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-3 text-sm">
            <Link href="/" className="text-background/70 hover:text-white transition-colors">{pt.pageNav.home}</Link>
            <Link href="/tours" className="text-background/70 hover:text-white transition-colors">{pt.pageNav.tours}</Link>
            <Link href="/transfers" className="text-background/70 hover:text-white transition-colors">{pt.pageNav.transfers}</Link>
            <Link href="/guides" className="text-background/70 hover:text-white transition-colors">{pt.pageNav.guides}</Link>
            <Link href="/practical" className="text-background/70 hover:text-white transition-colors">{pt.pageNav.practical}</Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-background/50">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.concept}</p>
        </div>
      </div>
    </footer>
  );
}
