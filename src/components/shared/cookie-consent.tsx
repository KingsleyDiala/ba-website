"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { PiGear } from "react-icons/pi";

type CookiePreferences = {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
};

const STORAGE_KEY = "cookie-consent";

function getStoredPreferences(): CookiePreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // ignore parse errors
  }
  return null;
}

function savePreferences(prefs: CookiePreferences) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
}

export function CookieConsent() {
  const t = useTranslations("cookie");
  const [visible, setVisible] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>(() => {
    if (typeof window === "undefined") {
      return { essential: true, analytics: false, marketing: false };
    }
    return getStoredPreferences() ?? { essential: true, analytics: false, marketing: false };
  });

  useEffect(() => {
    const stored = getStoredPreferences();
    if (!stored) {
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const all = { essential: true, analytics: true, marketing: true };
    savePreferences(all);
    setPreferences(all);
    setVisible(false);
    setSheetOpen(false);
  };

  const handleRejectAll = () => {
    const essential = { essential: true, analytics: false, marketing: false };
    savePreferences(essential);
    setPreferences(essential);
    setVisible(false);
    setSheetOpen(false);
  };

  const handleSave = () => {
    savePreferences(preferences);
    setVisible(false);
    setSheetOpen(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-40 mb-16 p-3 sm:mb-0 sm:p-6"
        >
          <div className="mx-auto max-w-4xl rounded-xl border bg-card p-4 shadow-lg ring-1 ring-foreground/5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <h3 className="text-base font-semibold text-foreground">
                  {t("title")}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("description")}
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRejectAll}
                  className="w-full sm:w-auto"
                >
                  {t("rejectAll")}
                </Button>

                <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                  <SheetTrigger
                    render={
                      <Button variant="outline" size="sm">
                        <PiGear className="mr-1.5 size-3.5" />
                        {t("settings")}
                      </Button>
                    }
                  />
                  <SheetContent side="bottom">
                    <SheetHeader>
                      <SheetTitle>{t("title")}</SheetTitle>
                      <SheetDescription>{t("description")}</SheetDescription>
                    </SheetHeader>
                    <div className="space-y-4 p-4">
                      {/* Essential */}
                      <div className="flex items-start gap-3">
                        <Checkbox
                          id="cookie-essential"
                          checked={true}
                          disabled
                        />
                        <div>
                          <Label
                            htmlFor="cookie-essential"
                            className="text-sm font-medium"
                          >
                            {t("essential")}
                          </Label>
                          <p className="text-xs text-muted-foreground">
                            {t("essentialDesc")}
                          </p>
                        </div>
                      </div>

                      {/* Analytics */}
                      <div className="flex items-start gap-3">
                        <Checkbox
                          id="cookie-analytics"
                          checked={preferences.analytics}
                          onCheckedChange={(checked) =>
                            setPreferences((p) => ({
                              ...p,
                              analytics: checked === true,
                            }))
                          }
                        />
                        <div>
                          <Label
                            htmlFor="cookie-analytics"
                            className="text-sm font-medium"
                          >
                            {t("analytics")}
                          </Label>
                          <p className="text-xs text-muted-foreground">
                            {t("analyticsDesc")}
                          </p>
                        </div>
                      </div>

                      {/* Marketing */}
                      <div className="flex items-start gap-3">
                        <Checkbox
                          id="cookie-marketing"
                          checked={preferences.marketing}
                          onCheckedChange={(checked) =>
                            setPreferences((p) => ({
                              ...p,
                              marketing: checked === true,
                            }))
                          }
                        />
                        <div>
                          <Label
                            htmlFor="cookie-marketing"
                            className="text-sm font-medium"
                          >
                            {t("marketing")}
                          </Label>
                          <p className="text-xs text-muted-foreground">
                            {t("marketingDesc")}
                          </p>
                        </div>
                      </div>
                    </div>
                    <SheetFooter>
                      <Button onClick={handleSave}>{t("save")}</Button>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>

                <Button size="sm" onClick={handleAcceptAll} className="w-full sm:w-auto">
                  {t("acceptAll")}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
