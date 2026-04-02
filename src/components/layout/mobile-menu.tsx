"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { usePathname, Link } from "@/i18n/navigation";
import { motion } from "motion/react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { PiList } from "react-icons/pi";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";

const navLinks = [
  { href: "/fuehrerscheine", key: "courses" as const },
  { href: "/team", key: "team" as const },
  { href: "/standorte", key: "locations" as const },
  { href: "/erfolge", key: "successStories" as const },
  { href: "/faq", key: "faq" as const },
  { href: "/kontakt", key: "contact" as const },
];

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileMenu({ open, onOpenChange }: MobileMenuProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();

  // Close on route change
  useEffect(() => {
    onOpenChange(false);
  }, [pathname, onOpenChange]);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => onOpenChange(true)}
      >
        <PiList className="size-5" />
      </Button>

      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="flex flex-col">
          <SheetHeader>
            <SheetTitle className="text-lg font-bold text-primary">
              BA Fahrschule
            </SheetTitle>
            <SheetDescription className="sr-only">
              Navigation
            </SheetDescription>
          </SheetHeader>

          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 pt-4">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.key}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * index, duration: 0.3, ease: "easeOut" }}
              >
                <Link
                  href={link.href}
                  onClick={() => onOpenChange(false)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={cn(
                    "flex items-center rounded-lg px-3 py-4 text-lg font-medium transition-colors hover:bg-accent",
                    pathname === link.href
                      ? "font-semibold text-primary"
                      : "text-foreground"
                  )}
                >
                  {t(link.key)}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.05 * navLinks.length,
                duration: 0.3,
                ease: "easeOut",
              }}
              className="pt-4"
            >
              <LanguageSwitcher variant="full" className="w-full justify-start" />
            </motion.div>
          </nav>

          <SheetFooter className="px-4 pb-6">
            <Link
              href="/anmeldung"
              onClick={() => onOpenChange(false)}
              className="w-full"
            >
              <Button className="w-full h-11 text-base">{t("register")}</Button>
            </Link>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
