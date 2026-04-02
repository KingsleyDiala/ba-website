"use client";

import { MapboxMap, type MarkerData } from "@/components/shared/mapbox-map";

type BranchForMap = {
  name: string;
  address: string;
  city: string;
  postcode: string;
  latitude?: number | null;
  longitude?: number | null;
};

export function BranchMap({ branch }: { branch: BranchForMap }) {
  if (!branch.latitude || !branch.longitude) return null;

  const marker: MarkerData = {
    id: "branch",
    name: branch.name,
    address: `${branch.address.replace(/,\s*$/, "")}, ${branch.postcode} ${branch.city}`,
    lat: branch.latitude,
    lng: branch.longitude,
  };

  return (
    <MapboxMap
      markers={[marker]}
      className="h-64 shadow-lg sm:h-80"
      fitBounds={false}
      zoom={14}
    />
  );
}
