"use client";

import { useTranslations } from "next-intl";
import { MapboxMap, type MarkerData } from "@/components/shared/mapbox-map";
import { PiMapPin } from "react-icons/pi";

interface ContactSidebarMapProps {
  name: string;
  address: string;
  latitude?: number | null;
  longitude?: number | null;
}

export function ContactSidebarMap({
  name,
  address,
  latitude,
  longitude,
}: ContactSidebarMapProps) {
  const t = useTranslations("contact.sidebar");

  if (!latitude || !longitude) {
    return (
      <div className="mt-6 overflow-hidden rounded-xl">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-45 flex-col items-center justify-center gap-2 bg-muted transition-colors hover:bg-muted/80 sm:h-62.5"
        >
          <PiMapPin className="size-8 text-primary" />
          <span className="text-sm font-medium text-primary">
            {t("getDirections")}
          </span>
          <span className="max-w-50 text-center text-xs text-muted-foreground">
            {address}
          </span>
        </a>
      </div>
    );
  }

  const marker: MarkerData = {
    id: "contact",
    name,
    address,
    lat: latitude,
    lng: longitude,
  };

  return (
    <MapboxMap
      markers={[marker]}
      className="mt-6 h-45 sm:h-62.5"
      fitBounds={false}
      zoom={14}
      interactive={true}
    />
  );
}
