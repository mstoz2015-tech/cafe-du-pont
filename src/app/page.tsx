"use client";

import { useState } from "react";

const HOURS = [
  { day: "Lundi", hours: "10:00 – 21:00" },
  { day: "Mardi", hours: "Fermé", closed: true },
  { day: "Mercredi", hours: "10:00 – 23:00" },
  { day: "Jeudi", hours: "10:00 – 23:00" },
  { day: "Vendredi", hours: "10:00 – 23:00" },
  { day: "Samedi", hours: "10:00 – 23:00" },
  { day: "Dimanche", hours: "10:00 – 23:00" },
];

const PLATFORMS = [
  { name: "Instagram", url: "https://www.instagram.com/cafe.dupont/", icon: "📷" },
  { name: "Facebook", url: "https://www.facebook.com/cafedupontvianden/", icon: "📘" },
  { name: "TripAdvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g190355-d12345678-Reviews-Cafe_du_Pont-Vianden_Diekirch_District.html", icon: "🦉" },
  { name: "Visit Éislek", url: "https://www.visit-eislek.lu/fr/gastronomie/cafe-du-pont", icon: "🏞️" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<"fr" | "en" | "nl">("fr");

  const t = {
    fr: {
      slogan: "The cosiest bar‑restaurant in Luxembourg",
      heroSub: "Cuisine régionale, spécialités néerlandaises et terrasse au bord de l'Our, en plein cœur de Vianden.",
      reserve: "Appeler",
      aboutTitle: "Une histoire de pont",
      aboutText1: "Le Café du Pont est installé dans l'ancienne maison de l'exploitant du pont de Vianden. Un lieu chargé d'histoire, transformé en un bar‑restaurant chaleureux où l'on se sent chez soi.",
      aboutText2: "Propriété néerlandaise, l'établissement marie le meilleur de deux cultures : la tradition luxembourgeoise et les spécialités des Pays‑Bas, le tout dans une ambiance cosy unique.",
      cuisineTitle: "Notre cuisine",
      cuisineSub: "Régionale, traditionnelle luxembourgeoise et spécialités néerlandaises.",
      menuALaCarte: "Carte",
      menuDej: "Menu déjeuner",
      menuAllDay: "Service continu toute la journée — menu déjeuner et carte disponibles à toute heure.",
      terraceTitle: "La terrasse sur l'Our",
      terraceText: "Notre terrasse donne directement sur la rivière Our. Installez‑vous pour un café, un déjeuner ou un verre en soirée, avec la vue sur l'eau et le château en toile de fond.",
      terrace1: "Vue imprenable sur la rivière Our",
      terrace2: "En plein centre touristique de Vianden",
      terrace3: "Ambiance cosy et détendue",
      hoursTitle: "Horaires",
      hoursNote: "Ouvert tous les jours sauf le mardi.",
      closed: "Fermé",
      locationTitle: "Nous trouver",
      address: "Adresse",
      phone: "Téléphone",
      email: "Email",
      callNow: "Appeler",
      itinerary: "Itinéraire",
      nearText: "Sur la Grand‑Rue, l'artère principale de Vianden, à deux pas du château et des bords de l'Our.",
      platformsTitle: "Retrouvez-nous aussi sur",
      footer: "Bar‑restaurant cosy au cœur de Vianden. Cuisine régionale, spécialités néerlandaises, terrasse sur l'Our. Depuis toujours, le rendez‑vous des bons moments.",
      copyright: "Tous droits réservés.",
    },
    en: {
      slogan: "The cosiest bar‑restaurant in Luxembourg",
      heroSub: "Regional cuisine, Dutch specialties and a terrace on the Our river, in the heart of Vianden.",
      reserve: "Call us",
      aboutTitle: "A story of a bridge",
      aboutText1: "Café du Pont is housed in the former bridge keeper's house of Vianden. A place steeped in history, transformed into a warm bar‑restaurant where everyone feels at home.",
      aboutText2: "Dutch‑owned, the establishment blends the best of two cultures: Luxembourgish tradition and Dutch specialties, all in a uniquely cosy atmosphere.",
      cuisineTitle: "Our cuisine",
      cuisineSub: "Regional, traditional Luxembourgish and Dutch specialties.",
      menuALaCarte: "À la carte",
      menuDej: "Lunch menu",
      menuAllDay: "Continuous service all day — lunch menu and à la carte available at any time.",
      terraceTitle: "The terrace on the Our",
      terraceText: "Our terrace overlooks the Our river. Sit down for a coffee, lunch or an evening drink, with the water and the castle as your backdrop.",
      terrace1: "Stunning view of the Our river",
      terrace2: "Right in Vianden's tourist centre",
      terrace3: "Cosy and relaxed atmosphere",
      hoursTitle: "Opening hours",
      hoursNote: "Open every day except Tuesday.",
      closed: "Closed",
      locationTitle: "Find us",
      address: "Address",
      phone: "Phone",
      email: "Email",
      callNow: "Call",
      itinerary: "Directions",
      nearText: "On the Grand‑Rue, Vianden's main street, steps from the castle and the Our riverbanks.",
      platformsTitle: "Also find us on",
      footer: "Cosy bar‑restaurant in the heart of Vianden. Regional cuisine, Dutch specialties, terrace on the Our. The go‑to spot for good times.",
      copyright: "All rights reserved.",
    },
    nl: {
      slogan: "The cosiest bar‑restaurant in Luxembourg",
      heroSub: "Regionale keuken, Nederlandse specialiteiten en een terras aan de Our, in het hart van Vianden.",
      reserve: "Bel ons",
      aboutTitle: "Een verhaal over een brug",
      aboutText1: "Café du Pont is gevestigd in het voormalige huis van de brugwachter van Vianden. Een plek vol geschiedenis, omgetoverd tot een warm bar‑restaurant waar iedereen zich thuis voelt.",
      aboutText2: "Nederlands eigendom, het etablissement combineert het beste van twee culturen: Luxemburgse traditie en Nederlandse specialiteiten, in een uniek gezellige sfeer.",
      cuisineTitle: "Onze keuken",
      cuisineSub: "Regionale, traditioneel Luxemburgse en Nederlandse specialiteiten.",
      menuALaCarte: "À la carte",
      menuDej: "Lunchmenu",
      menuAllDay: "Doorlopende service de hele dag — lunchmenu en à la carte op elk moment beschikbaar.",
      terraceTitle: "Het terras aan de Our",
      terraceText: "Ons terras kijkt uit over de Our. Neem plaats voor een koffie, lunch of een drankje 's avonds, met het water en het kasteel op de achtergrond.",
      terrace1: "Prachtig uitzicht op de Our",
      terrace2: "Midden in het toeristische centrum van Vianden",
      terrace3: "Gezellige en ontspannen sfeer",
      hoursTitle: "Openingstijden",
      hoursNote: "Elke dag open behalve dinsdag.",
      closed: "Gesloten",
      locationTitle: "Vind ons",
      address: "Adres",
      phone: "Telefoon",
      email: "E‑mail",
      callNow: "Bellen",
      itinerary: "Route",
      nearText: "Aan de Grand‑Rue, de hoofdstraat van Vianden, op loopafstand van het kasteel en de oevers van de Our.",
      platformsTitle: "Vind ons ook op",
      footer: "Gezellig bar‑restaurant in het hart van Vianden. Regionale keuken, Nederlandse specialiteiten, terras aan de Our. Dé plek voor goede momenten.",
      copyright: "Alle rechten voorbehouden.",
    },
  };

  const text = t[lang];
  const langLabel = { fr: "FR", en: "EN", nl: "NL" };
  const nextLang = (l: string) => (l === "fr" ? "en" : l === "en" ? "nl" : "fr");

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-stone-200">
        <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#" className="text-xl font-serif font-bold tracking-tight text-amber-800">
            Café du Pont
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <a href="#cuisine" className="hover:text-amber-700 transition-colors">{lang === "fr" ? "Cuisine" : lang === "nl" ? "Keuken" : "Cuisine"}</a>
            <a href="#terrasse" className="hover:text-amber-700 transition-colors">{lang === "fr" ? "Terrasse" : "Terrace"}</a>
            <a href="#horaires" className="hover:text-amber-700 transition-colors">{lang === "fr" ? "Horaires" : lang === "nl" ? "Tijden" : "Hours"}</a>
            <a href="#trouver" className="hover:text-amber-700 transition-colors">{lang === "fr" ? "Nous trouver" : lang === "nl" ? "Vind ons" : "Find us"}</a>
            <a href="tel:+352834061" className="bg-indigo-700 text-white px-4 py-2 rounded-full hover:bg-indigo-800 transition-colors">{text.reserve}</a>
            <button onClick={() => setLang(nextLang(lang) as "fr"|"en"|"nl")} className="text-xs px-2 py-1 border border-stone-300 rounded hover:bg-stone-100 transition-colors">
              {langLabel[nextLang(lang) as keyof typeof langLabel]}
            </button>
          </div>
          <div className="md:hidden flex items-center gap-2">
            <button onClick={() => setLang(nextLang(lang) as "fr"|"en"|"nl")} className="text-xs px-2 py-1 border border-stone-300 rounded">{langLabel[nextLang(lang) as keyof typeof langLabel]}</button>
            <button className="p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              <div className="w-6 flex flex-col gap-1">
                <span className={`block h-0.5 bg-stone-800 transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
                <span className={`block h-0.5 bg-stone-800 transition-all ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 bg-stone-800 transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
              </div>
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-stone-200 px-4 py-4 flex flex-col gap-3 text-sm font-medium text-stone-600">
            <a href="#cuisine" onClick={() => setMenuOpen(false)}>Cuisine</a>
            <a href="#terrasse" onClick={() => setMenuOpen(false)}>Terrasse</a>
            <a href="#horaires" onClick={() => setMenuOpen(false)}>Horaires</a>
            <a href="#trouver" onClick={() => setMenuOpen(false)}>Nous trouver</a>
            <a href="tel:+352834061" onClick={() => setMenuOpen(false)} className="text-indigo-700">📞 {text.reserve}</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80')" }}>
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/40 via-stone-900/50 to-stone-900/70" />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-3xl">
          <p className="text-indigo-200 text-xs tracking-[0.3em] uppercase mb-3 font-medium">Vianden · Luxembourg</p>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 leading-tight">Café<br />du Pont</h1>
          <p className="text-lg md:text-xl text-indigo-200 italic mb-3 font-serif">{text.slogan}</p>
          <p className="text-base md:text-lg text-stone-200 mb-8 leading-relaxed max-w-xl mx-auto">{text.heroSub}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+352****4061" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-colors shadow-lg">📞 +352 83 40 61</a>
            <a href="#cuisine" className="inline-block border border-white/40 hover:border-white text-white px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-colors">{lang === "fr" ? "Découvrir" : "Discover"} ↓</a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center"><div className="w-1 h-2 bg-white rounded-full mt-1.5 animate-bounce" /></div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-indigo-600 text-xs tracking-[0.2em] uppercase mb-3 font-medium">Vianden, Luxembourg</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6">{text.aboutTitle}</h2>
          <p className="text-stone-500 leading-relaxed text-lg mb-4">{text.aboutText1}</p>
          <p className="text-stone-500 leading-relaxed text-lg">{text.aboutText2}</p>
        </div>
      </section>

      {/* CUISINE */}
      <section id="cuisine" className="py-20 px-4 bg-stone-50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-indigo-600 text-xs tracking-[0.2em] uppercase mb-3 font-medium">{lang === "fr" ? "Ce que l'on sert" : lang === "nl" ? "Wat we serveren" : "What we serve"}</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">{text.cuisineTitle}</h2>
          <p className="text-stone-500 mb-8 max-w-xl mx-auto">{text.cuisineSub}</p>
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {[
              { icon: "🇱🇺", label: lang === "fr" ? "Régionale luxembourgeoise" : lang === "nl" ? "Luxemburgs regionaal" : "Luxembourgish regional" },
              { icon: "🇳🇱", label: lang === "fr" ? "Spécialités néerlandaises" : lang === "nl" ? "Nederlandse specialiteiten" : "Dutch specialties" },
              { icon: "🍽️", label: lang === "fr" ? "Carte & menu déjeuner" : lang === "nl" ? "À la carte & lunchmenu" : "À la carte & lunch menu" },
            ].map((c) => (
              <div key={c.label} className="bg-white rounded-xl p-5 shadow-sm border border-stone-100">
                <div className="text-3xl mb-2">{c.icon}</div>
                <p className="font-medium text-stone-700">{c.label}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-stone-400">{text.menuAllDay}</p>
        </div>
      </section>

      {/* TERRASSE */}
      <section id="terrasse" className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-indigo-600 text-xs tracking-[0.2em] uppercase mb-3 font-medium">{lang === "fr" ? "Le spot" : lang === "nl" ? "De plek" : "The spot"}</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6">{text.terraceTitle}</h2>
              <p className="text-stone-500 leading-relaxed mb-8">{text.terraceText}</p>
              <ul className="space-y-3 text-stone-600">
                <li className="flex gap-3"><span className="text-indigo-500">🏞️</span>{text.terrace1}</li>
                <li className="flex gap-3"><span className="text-indigo-500">📍</span>{text.terrace2}</li>
                <li className="flex gap-3"><span className="text-indigo-500">✨</span>{text.terrace3}</li>
              </ul>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg h-80 bg-stone-200">
              <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80')" }} />
            </div>
          </div>
        </div>
      </section>

      {/* HOURS */}
      <section id="horaires" className="py-20 px-4 bg-indigo-800 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3">{text.hoursTitle}</h2>
          <p className="text-indigo-200 mb-8">{text.hoursNote}</p>
          <div className="bg-white/10 backdrop-blur rounded-xl overflow-hidden max-w-sm mx-auto">
            {HOURS.map((h, i) => (
              <div key={h.day} className={`flex justify-between px-6 py-3 text-sm ${i < HOURS.length - 1 ? "border-b border-white/10" : ""} ${h.closed ? "opacity-60" : ""}`}>
                <span className="font-medium">{["fr","nl"].includes(lang) ? h.day : h.day === "Lundi" ? "Monday" : h.day === "Mardi" ? "Tuesday" : h.day === "Mercredi" ? "Wednesday" : h.day === "Jeudi" ? "Thursday" : h.day === "Vendredi" ? "Friday" : h.day === "Samedi" ? "Saturday" : "Sunday"}</span>
                <span>{h.closed ? text.closed : h.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="trouver" className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-indigo-600 text-xs tracking-[0.2em] uppercase mb-3 font-medium">{lang === "fr" ? "Venir" : lang === "nl" ? "Komen" : "Come"}</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6">{text.locationTitle}</h2>
              <div className="space-y-5 text-stone-600">
                <div className="flex gap-3"><span className="text-2xl">📍</span><div><p className="font-semibold text-stone-800">{text.address}</p><p>1, Grand‑Rue<br />L‑9410 Vianden, Luxembourg</p></div></div>
                <div className="flex gap-3"><span className="text-2xl">📞</span><div><p className="font-semibold text-stone-800">{text.phone}</p><a href="tel:+352****4061" className="text-xl hover:text-indigo-700 transition-colors">+352 83 40 61</a></div></div>
                <div className="flex gap-3"><span className="text-2xl">✉️</span><div><p className="font-semibold text-stone-800">{text.email}</p><a href="mailto:info@cafedupont.lu" className="hover:text-indigo-700 transition-colors">info@cafedupont.lu</a></div></div>
                <div className="flex gap-3"><span className="text-2xl">🚶</span><div><p className="text-sm">{text.nearText}</p></div></div>
                <div className="flex gap-2 pt-2">
                  <a href="tel:+352****4061" className="inline-block bg-indigo-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-800 transition-colors">📞 {text.callNow}</a>
                  <a href="https://www.google.com/maps/dir/?api=1&destination=49.934,6.206" target="_blank" rel="noopener noreferrer" className="inline-block border border-stone-300 text-stone-700 px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-stone-50 transition-colors">🗺️ {text.itinerary}</a>
                </div>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg h-80 bg-stone-200">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2598.5!2d6.206!3d49.934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCaf%C3%A9%20du%20Pont%20Vianden!5e0!3m2!1sfr!2slu!4v1000000000000" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Café du Pont — Google Maps" />
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORMS */}
      <section className="py-16 px-4 bg-stone-50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-stone-400 text-xs tracking-[0.2em] uppercase mb-3 font-medium">{text.platformsTitle}</p>
          <div className="flex flex-wrap justify-center gap-4">
            {PLATFORMS.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-stone-200 px-4 py-2.5 rounded-full text-sm font-medium text-stone-700 hover:border-indigo-300 hover:shadow-sm transition-all">
                <span>{p.icon}</span><span>{p.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-900 text-stone-400 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center text-sm space-y-4">
          <div className="flex justify-center gap-4 mb-4">
            <a href="https://www.instagram.com/cafe.dupont/" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-white transition-colors">📷 Instagram</a>
            <a href="https://www.facebook.com/cafedupontvianden/" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-white transition-colors">📘 Facebook</a>
          </div>
          <p className="text-white font-serif text-lg font-bold">Café du Pont</p>
          <p className="max-w-md mx-auto">{text.footer}</p>
          <p>1, Grand‑Rue · L‑9410 Vianden · Luxembourg<br /><a href="tel:+352****4061" className="hover:text-white transition-colors">+352 83 40 61</a> · <a href="mailto:info@cafedupont.lu" className="hover:text-white transition-colors">info@cafedupont.lu</a></p>
          <p className="text-stone-500 text-xs pt-4">© {new Date().getFullYear()} Café du Pont. {text.copyright}</p>
        </div>
      </footer>
    </>
  );
}
