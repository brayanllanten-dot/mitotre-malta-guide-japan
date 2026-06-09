import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/lib/LanguageContext";
import type { Lang } from "@/lib/i18n";

const LANGS: { code: Lang; label: string }[] = [
  { code: "ja", label: "日本語" },
  { code: "en", label: "EN" },
  { code: "zh", label: "中文" },
  { code: "ko", label: "한국어" },
];

export default function Header() {
  const { lang, setLang, pt } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu and scroll to top on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location]);

  // Lock/unlock body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: pt.pageNav.home, href: "/" },
    { name: pt.pageNav.tours, href: "/tours" },
    { name: pt.pageNav.transfers, href: "/transfers" },
    { name: pt.pageNav.guides, href: "/guides" },
    { name: pt.pageNav.practical, href: "/practical" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/" || location === "";
    return location.startsWith(href);
  };

  const isOnHome = location === "/" || location === "";
  const isTransparent = !isScrolled && isOnHome && !isMobileMenuOpen;

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      {/* ── Header bar ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || !isOnHome
            ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0" onClick={closeMenu}>
              <img
                src={`${import.meta.env.BASE_URL}logo.avif`}
                alt="MITOTRE"
                className={`h-8 w-auto object-contain transition-all ${
                  isTransparent ? "brightness-0 invert" : "brightness-100"
                }`}
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${
                    isActive(link.href)
                      ? isTransparent
                        ? "text-white bg-white/20"
                        : "text-primary bg-primary/10"
                      : isTransparent
                      ? "text-white/80 hover:text-white hover:bg-white/10"
                      : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Desktop Language Switcher */}
            <div className="hidden md:flex items-center gap-1 shrink-0">
              {LANGS.map((l, i) => (
                <React.Fragment key={l.code}>
                  {i > 0 && (
                    <span className={`text-xs ${isTransparent ? "text-white/30" : "text-foreground/30"}`}>|</span>
                  )}
                  <button
                    onClick={() => setLang(l.code)}
                    className={`text-xs font-medium px-1.5 py-0.5 rounded transition-colors ${
                      lang === l.code
                        ? isTransparent
                          ? "text-white font-bold"
                          : "text-primary font-bold"
                        : isTransparent
                        ? "text-white/60 hover:text-white"
                        : "text-foreground/50 hover:text-foreground"
                    }`}
                  >
                    {l.label}
                  </button>
                </React.Fragment>
              ))}
            </div>

            {/* Mobile Hamburger — only shown when menu is closed */}
            {!isMobileMenuOpen && (
              <button
                className={`lg:hidden p-2 ${isTransparent ? "text-white" : "text-foreground"}`}
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="メニューを開く"
              >
                <Menu size={24} />
              </button>
            )}

            {/* Spacer so header bar doesn't jump when hamburger hides */}
            {isMobileMenuOpen && (
              <div className="lg:hidden w-10 h-10" aria-hidden />
            )}
          </div>
        </div>
      </header>

      {/* ── Mobile Full-Screen Overlay ── */}
      {/*
        Rendered as a sibling of <header>, NOT inside it.
        z-[200] ensures it sits above all page content, hero images,
        sticky elements, and the header bar (z-50).
      */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="ナビゲーションメニュー"
        className={`lg:hidden fixed inset-0 z-[200] flex flex-col bg-background transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ width: "100vw", height: "100vh" }}
      >
        {/* Close button — top-right of the overlay */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-border shrink-0">
          <img
            src={`${import.meta.env.BASE_URL}logo.avif`}
            alt="MITOTRE"
            className="h-7 w-auto object-contain"
          />
          <button
            onClick={closeMenu}
            className="p-2 text-foreground hover:text-primary transition-colors"
            aria-label="メニューを閉じる"
          >
            <X size={24} />
          </button>
        </div>

        {/* Nav links — centered vertically in remaining space */}
        <div className="flex-1 flex flex-col justify-center items-center gap-6 px-6 overflow-y-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`text-2xl font-medium transition-colors ${
                isActive(link.href) ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Language switcher */}
          <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border w-full justify-center">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => { setLang(l.code); closeMenu(); }}
                className={`text-sm font-medium px-3 py-1.5 rounded-full border transition-colors ${
                  lang === l.code
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-foreground/20 text-foreground/60 hover:border-primary/40"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
