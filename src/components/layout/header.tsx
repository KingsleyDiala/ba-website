"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";

const navLinks = [
  { href: "/fuehrerscheine", key: "courses" as const },
  { href: "/team", key: "team" as const },
  { href: "/standorte", key: "locations" as const },
  { href: "/erfolge", key: "successStories" as const },
  { href: "/faq", key: "faq" as const },
  { href: "/kontakt", key: "contact" as const },
];

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <motion.header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled
          ? "border-border/50 bg-card/80 backdrop-blur-lg shadow-sm"
          : "border-transparent bg-card"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" locale={locale} className="flex items-center">
          <Image
            src="/images/logo.svg"
            alt="BA Fahrschule"
            width={140}
            height={42}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.key}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "font-semibold text-primary"
                    : "font-medium text-muted-foreground hover:text-foreground"
                )}
              >
                {t(link.key)}
                {isActive && (
                  <motion.div
                    layoutId="header-active-link"
                    className="absolute inset-x-1 -bottom-[calc(0.5rem+1px)] h-0.5 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher variant="icon" />
          <Link href="/anmeldung">
            <Button size="default">{t("register")}</Button>
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <MobileMenu open={mobileMenuOpen} onOpenChange={setMobileMenuOpen} />
        </div>
      </div>
    </motion.header>
  );
}
