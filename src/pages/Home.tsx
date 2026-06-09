import React, { lazy, Suspense } from "react";
import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import About from "@/components/About";
import History from "@/components/History";
import TouristSites from "@/components/TouristSites";
import ServicesTeaser from "@/components/ServicesTeaser";
import Gallery from "@/components/Gallery";
import PracticalInfo from "@/components/PracticalInfo";

import { useLanguage } from "@/lib/LanguageContext";
import { useSeoMeta } from "@/lib/useSeoMeta";

const MapSection = lazy(() => import("@/components/MapSection"));

const HOME_SEO: Record<string, { title: string; desc: string }> = {
  ja: {
    title: "マルタ旅行ガイド | MITOTRE – 日本語でマルタを旅する",
    desc: "地中海に浮かぶ歴史の宝庫・マルタ島を日本語でご案内。ヴァレッタ、ゴゾ島、ブルーラグーンなど観光情報やプライベートツアーはMITOTREへ。",
  },
  en: {
    title: "Malta Tourism Guide | MITOTRE – Explore Malta in Style",
    desc: "Discover Malta's UNESCO heritage, crystal-clear lagoons, and 3,000 years of history. Private tours, airport transfers, and Japanese-speaking guides by MITOTRE.",
  },
  zh: {
    title: "马耳他旅游指南 | MITOTRE – 探索地中海明珠",
    desc: "探索马耳他的世界遗产、蓝色泻湖与3000年历史。MITOTRE提供专属私人旅游、机场接送和日语导游服务。",
  },
  ko: {
    title: "몰타 여행 가이드 | MITOTRE – 지중해의 보석을 탐험하세요",
    desc: "유네스코 세계문화유산, 블루 라군, 3000년 역사의 몰타를 탐험하세요. MITOTRE의 프라이빗 투어, 공항 픽업, 일본어 가이드 서비스를 이용해 보세요.",
  },
};

export default function Home() {
  const { lang } = useLanguage();
  const seo = HOME_SEO[lang] ?? HOME_SEO.ja;
  useSeoMeta(seo.title, seo.desc);

  return (
    <Layout>
      <Hero />
      <About />
      <History />
      <TouristSites />
      <ServicesTeaser />
      <Gallery />
      <Suspense fallback={<div className="h-96 flex items-center justify-center text-foreground/40">地図を読み込み中...</div>}>
        <MapSection />
      </Suspense>
      <PracticalInfo />
    </Layout>
  );
}
