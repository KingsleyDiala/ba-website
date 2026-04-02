"use client";

import { useTranslations } from "next-intl";
import { MapboxMap, type MarkerData } from "@/components/shared/mapbox-map";

type BranchForMap = {
  slug: string;
  name: string;
  address: string;
  city: string;
  postcode: string;
  latitude?: number | null;
  longitude?: number | null;
};

export function LocationsMap({ branches }: { branches: BranchForMap[] }) {
  const t = useTranslations("common");
  const markers: MarkerData[] = branches
    .filter((b) => b.latitude && b.longitude)
    .map((b) => ({
      id: b.slug,
      name: b.name,
      address: `${b.address.replace(/,\s*$/, "")}, ${b.postcode} ${b.city}`,
      lat: b.latitude!,
      lng: b.longitude!,
      href: `/standorte/${b.slug}`,
    }));

  if (markers.length === 0) {
    return (
      <div className="flex h-[280px] items-center justify-center rounded-2xl bg-muted text-muted-foreground sm:h-[350px] lg:h-[450px]">
        <p className="text-sm">{t("mapUnavailableNoLocations")}</p>
      </div>
    );
  }

  return (
    <MapboxMap
      markers={markers}
      className="h-[280px] shadow-xl sm:h-[350px] lg:h-[450px]"
      fitBounds={markers.length > 1}
      zoom={markers.length === 1 ? 13 : 6}
    />
  );
}
