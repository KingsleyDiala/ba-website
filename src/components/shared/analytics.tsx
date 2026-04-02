"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";

const STORAGE_KEY = "cookie-consent";

function getAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const prefs = JSON.parse(stored);
      return prefs.analytics === true;
    }
  } catch {
    // ignore
  }
  return false;
}

interface AnalyticsProps {
  measurementId: string;
}

export function Analytics({ measurementId }: AnalyticsProps) {
  const [consent, setConsent] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Check consent on mount and listen for storage changes (e.g. user updates preferences)
  useEffect(() => {
    setConsent(getAnalyticsConsent());

    function onStorage(e: StorageEvent) {
      if (e.key === STORAGE_KEY) {
        setConsent(getAnalyticsConsent());
      }
    }

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Track page views on route change
  useEffect(() => {
    if (!consent || !measurementId) return;
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");
    window.gtag?.("config", measurementId, { page_path: url });
  }, [pathname, searchParams, consent, measurementId]);

  // Revoke consent: disable GA and delete cookies
  useEffect(() => {
    if (!consent && typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: "denied",
      });
      // Delete GA cookies
      document.cookie.split(";").forEach((c) => {
        const name = c.trim().split("=")[0];
        if (name.startsWith("_ga") || name.startsWith("_gid")) {
          document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=${window.location.hostname}`;
          document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
        }
      });
    }
  }, [consent]);

  if (!consent || !measurementId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
          });
          gtag('config', '${measurementId}', {
            page_path: window.location.pathname,
          });
        `}
      </Script>
    </>
  );
}
