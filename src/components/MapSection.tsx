import React, { useState, useEffect, useCallback, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { motion, AnimatePresence } from "framer-motion";
import L from "leaflet";
import { useLanguage } from "@/lib/LanguageContext";

const STATIC_SITES = [
  { image: "valletta.jpg",    lat: 35.8997, lng: 14.5147, englishName: "Valletta" },
  { image: "stjohns.jpg",     lat: 35.8982, lng: 14.5125, englishName: "St. John's Co-Cathedral" },
  { image: "blue-lagoon.jpg", lat: 36.0139, lng: 14.3364, englishName: "Blue Lagoon, Comino" },
  { image: "mnajdra.jpg",     lat: 35.8267, lng: 14.4364, englishName: "Mnajdra Temples" },
  { image: "popeye.jpg",      lat: 35.9264, lng: 14.3319, englishName: "Popeye Village" },
  { image: "marsaxlokk.jpg",  lat: 35.8406, lng: 14.5436, englishName: "Marsaxlokk" },
  { image: "mdina.jpg",       lat: 35.8864, lng: 14.4025, englishName: "Mdina" },
  { image: "gozo.jpg",        lat: 36.0444, lng: 14.25,   englishName: "Gozo Island" },
];

function createCustomIcon(isSelected: boolean) {
  return L.divIcon({
    className: "",
    html: `
      <div style="
        width: ${isSelected ? "40px" : "32px"};
        height: ${isSelected ? "40px" : "32px"};
        background: ${isSelected ? "#c8860a" : "#1a5f7a"};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 12px rgba(0,0,0,0.35);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
        cursor: pointer;
      ">
        <div style="
          width: ${isSelected ? "12px" : "9px"};
          height: ${isSelected ? "12px" : "9px"};
          background: white;
          border-radius: 50%;
        "></div>
      </div>
    `,
    iconSize: isSelected ? [40, 40] : [32, 32],
    iconAnchor: isSelected ? [20, 20] : [16, 16],
    popupAnchor: [0, isSelected ? -22 : -18],
  });
}

function FlyToSite({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], 13, { duration: 1.2 });
  }, [lat, lng, map]);
  return null;
}

export default function MapSection() {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [mapActive, setMapActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const BASE = import.meta.env.BASE_URL;

  const sites = t.sites.items.map((item, i) => ({
    ...STATIC_SITES[i],
    name: item.name,
    description: item.description,
    tag: item.tag,
  }));

  const selected = selectedIndex !== null ? sites[selectedIndex] : null;

  const activateMap = useCallback(() => {
    setMapActive(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setMapActive(false), 4000);
  }, []);

  useEffect(() => {
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  return (
    <section id="map" className="py-14 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4">{t.map.title}</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-foreground/80 max-w-2xl mx-auto text-sm md:text-base">{t.map.subtitle}</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* MAP + DETAIL — first on mobile, second column on desktop */}
          <div className="flex-1 flex flex-col gap-4 min-w-0 order-1 lg:order-2">

            {/* Map with mobile touch guard */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative rounded-2xl overflow-hidden shadow-xl border border-card-border"
              style={{ height: "clamp(260px, 50vw, 480px)" }}
            >
              <MapContainer
                center={[35.9375, 14.3754]}
                zoom={10}
                style={{ height: "100%", width: "100%" }}
                zoomControl={true}
                scrollWheelZoom={false}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {selected && <FlyToSite lat={selected.lat} lng={selected.lng} />}
                {sites.map((site, i) => (
                  <Marker
                    key={site.englishName}
                    position={[site.lat, site.lng]}
                    icon={createCustomIcon(selectedIndex === i)}
                    eventHandlers={{ click: () => setSelectedIndex(i) }}
                  >
                    <Popup>
                      <div style={{ minWidth: "140px" }}>
                        <strong style={{ fontSize: "13px" }}>{site.name}</strong>
                        <br />
                        <span style={{ fontSize: "11px", color: "#666" }}>{site.englishName}</span>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>

              {/* Mobile scroll guard — tap to activate map for 4 s, then re-locks */}
              {!mapActive && (
                <div
                  className="absolute inset-0 z-[1000] lg:hidden flex items-center justify-center cursor-pointer"
                  onClick={activateMap}
                  onTouchStart={(e) => { e.preventDefault(); activateMap(); }}
                >
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="relative bg-white/92 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-xl text-center border border-white/50">
                    <div className="text-2xl mb-1.5">🗺️</div>
                    <p className="text-sm font-semibold text-foreground">タップして地図を操作</p>
                    <p className="text-[11px] text-foreground/50 mt-0.5">Tap to interact with map</p>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Detail card */}
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div
                  key={selected.englishName}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="bg-card rounded-2xl border border-card-border overflow-hidden shadow-md flex flex-col sm:flex-row"
                >
                  <div className="sm:w-48 h-44 sm:h-auto shrink-0 relative overflow-hidden">
                    <img
                      src={`${BASE}${selected.image}`}
                      alt={selected.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10"></div>
                  </div>
                  <div className="p-4 md:p-5 flex flex-col justify-center">
                    <span className="text-xs font-semibold text-accent mb-1 uppercase tracking-wider">
                      {selected.tag}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-primary mb-0.5">{selected.name}</h3>
                    <p className="text-sm text-foreground/60 mb-2">{selected.englishName}</p>
                    <p className="text-sm text-foreground/80 leading-relaxed">{selected.description}</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-card rounded-2xl border border-card-border p-5 text-center text-foreground/50 text-sm"
                >
                  {t.map.placeholder}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* SIDEBAR — second on mobile (below map), left column on desktop */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full order-2 lg:order-1 lg:w-72 shrink-0"
          >
            {/* Mobile: horizontal scrollable chip strip */}
            <div className="flex lg:hidden overflow-x-auto gap-2 pb-2 snap-x snap-mandatory -mx-1 px-1">
              {sites.map((site, i) => (
                <button
                  key={site.englishName}
                  onClick={() => setSelectedIndex(i)}
                  className={`flex-none snap-start text-left px-3.5 py-2.5 rounded-xl border transition-all duration-200 min-w-[6.5rem] max-w-[9rem] ${
                    selectedIndex === i
                      ? "bg-primary text-primary-foreground border-primary shadow-md"
                      : "bg-card border-card-border"
                  }`}
                >
                  <div className={`text-[10px] font-semibold mb-0.5 ${selectedIndex === i ? "text-primary-foreground/70" : "text-accent"}`}>
                    {site.tag}
                  </div>
                  <div className="font-bold text-xs leading-snug line-clamp-2">{site.name}</div>
                </button>
              ))}
            </div>

            {/* Desktop: vertical list */}
            <div className="hidden lg:flex flex-col gap-2">
              {sites.map((site, i) => (
                <button
                  key={site.englishName}
                  onClick={() => setSelectedIndex(i)}
                  className={`text-left px-4 py-3 rounded-xl border transition-all duration-200 flex items-center gap-3 group ${
                    selectedIndex === i
                      ? "bg-primary text-primary-foreground border-primary shadow-md"
                      : "bg-card border-card-border hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                      selectedIndex === i ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                    }`}
                  >
                    {site.tag}
                  </span>
                  <div className="min-w-0">
                    <div className="font-bold text-sm truncate">{site.name}</div>
                    <div className={`text-xs truncate ${selectedIndex === i ? "text-primary-foreground/70" : "text-foreground/50"}`}>
                      {site.englishName}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
