"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { PiArrowRight, PiHouse, PiPhone } from "react-icons/pi";

type Locale = "de" | "en" | "ar" | "uk" | "fr";

const translations: Record<Locale, {
  heading: string;
  description: string;
  home: string;
  contact: string;
  popularPages: string;
  links: { href: string; label: string }[];
}> = {
  de: {
    heading: "Falsche Abfahrt genommen?",
    description: "Diese Seite existiert leider nicht. Aber keine Sorge — wir bringen dich zurück auf die richtige Strecke.",
    home: "Zur Startseite",
    contact: "Kontakt",
    popularPages: "Beliebte Seiten",
    links: [
      { href: "/fuehrerscheine", label: "Führerscheinklassen" },
      { href: "/standorte", label: "Standorte" },
      { href: "/anmeldung", label: "Anmeldung" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  en: {
    heading: "Took a wrong turn?",
    description: "This page doesn't exist. But don't worry — we'll get you back on track.",
    home: "Go to homepage",
    contact: "Contact",
    popularPages: "Popular pages",
    links: [
      { href: "/fuehrerscheine", label: "License classes" },
      { href: "/standorte", label: "Locations" },
      { href: "/anmeldung", label: "Registration" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  ar: {
    heading: "هل أخذت المنعطف الخاطئ؟",
    description: "هذه الصفحة غير موجودة. لا تقلق — سنعيدك إلى المسار الصحيح.",
    home: "الصفحة الرئيسية",
    contact: "اتصل بنا",
    popularPages: "صفحات مهمة",
    links: [
      { href: "/fuehrerscheine", label: "فئات الرخص" },
      { href: "/standorte", label: "الفروع" },
      { href: "/anmeldung", label: "التسجيل" },
      { href: "/faq", label: "الأسئلة الشائعة" },
    ],
  },
  uk: {
    heading: "Звернули не туди?",
    description: "Ця сторінка не існує. Але не хвилюйтеся — ми повернемо вас на правильний шлях.",
    home: "На головну",
    contact: "Контакти",
    popularPages: "Популярні сторінки",
    links: [
      { href: "/fuehrerscheine", label: "Категорії прав" },
      { href: "/standorte", label: "Філії" },
      { href: "/anmeldung", label: "Реєстрація" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  fr: {
    heading: "Mauvaise direction ?",
    description: "Cette page n'existe pas. Pas de souci — on vous remet sur la bonne voie.",
    home: "Accueil",
    contact: "Contact",
    popularPages: "Pages populaires",
    links: [
      { href: "/fuehrerscheine", label: "Catégories de permis" },
      { href: "/standorte", label: "Nos agences" },
      { href: "/anmeldung", label: "Inscription" },
      { href: "/faq", label: "FAQ" },
    ],
  },
};

const SUPPORTED_LOCALES = new Set<string>(["de", "en", "ar", "uk", "fr"]);

function detectLocale(): Locale {
  if (typeof window === "undefined") return "de";
  const segment = window.location.pathname.split("/")[1];
  return SUPPORTED_LOCALES.has(segment) ? (segment as Locale) : "de";
}

export default function NotFound() {
  const [locale, setLocale] = useState<Locale>("de");

  useEffect(() => {
    setLocale(detectLocale());
  }, []);

  const t = translations[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <div className="flex min-h-screen flex-col" dir={dir}>
      <section className="relative flex flex-1 items-center overflow-hidden bg-linear-to-br from-brand-700 via-brand-600 to-brand-500">
        {/* Decorative floating circles */}
        <motion.div
          className="absolute -top-20 -right-20 size-72 rounded-full bg-white/5"
          animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-24 -left-24 size-96 rounded-full bg-white/5"
          animate={{ scale: [1, 1.1, 1], opacity: [0.04, 0.08, 0.04] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 size-40 rounded-full bg-white/3"
          animate={{ y: [0, -20, 0], opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-3xl px-6 py-20 text-center sm:px-8">
          {/* Large 404 number */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="text-[8rem] font-black leading-none tracking-tighter text-white/10 sm:text-[12rem]">
              404
            </span>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="-mt-10 sm:-mt-16"
          >
            <h1 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              {t.heading}
            </h1>
            <p className="mx-auto mt-4 max-w-md text-base text-white/70 sm:text-lg">
              {t.description}
            </p>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              href="/"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-white px-8 text-sm font-bold text-brand-700 shadow-lg transition-all hover:bg-gray-100 sm:w-auto"
            >
              <PiHouse className="size-4" />
              {t.home}
            </Link>
            <Link
              href="/kontakt"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-white/30 bg-white/5 px-8 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/10 sm:w-auto"
            >
              <PiPhone className="size-4" />
              {t.contact}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-brand-800 px-6 py-6 text-center sm:px-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-white/40">
          {t.popularPages}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {t.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group inline-flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-white"
            >
              {link.label}
              <PiArrowRight className="size-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
}
