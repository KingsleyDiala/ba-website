"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import "mapbox-gl/dist/mapbox-gl.css";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

type MarkerData = {
  id: string;
  name: string;
  address: string;
  lng: number;
  lat: number;
  href?: string;
};

interface MapboxMapProps {
  markers: MarkerData[];
  className?: string;
  zoom?: number;
  interactive?: boolean;
  fitBounds?: boolean;
  markerColor?: string;
}

export function MapboxMap({
  markers,
  className,
  zoom = 12,
  interactive = true,
  fitBounds = true,
  markerColor = "#32508f",
}: MapboxMapProps) {
  const t = useTranslations("common");
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<{ remove: () => void } | null>(null);
  const [loaded, setLoaded] = useState(false);

  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  // Serialize markers to prevent unnecessary re-renders when the reference changes
  const markersKey = useMemo(() => JSON.stringify(markers), [markers]);

  useEffect(() => {
    if (!token || !mapContainer.current || mapRef.current) return;

    let cancelled = false;

    async function initMap() {
      const mb = await import("mapbox-gl");
      if (cancelled) return;

      mb.default.accessToken = token!;

      // Calculate initial center
      const center: [number, number] =
        markers.length > 0
          ? [markers[0].lng, markers[0].lat]
          : [11.0328, 50.9787];

      const map = new mb.default.Map({
        container: mapContainer.current!,
        style: "mapbox://styles/mapbox/navigation-day-v1",
        center,
        zoom: fitBounds && markers.length > 1 ? 4 : zoom,
        interactive,
        attributionControl: false,
        pitch: 45,
        bearing: -10,
        antialias: true,
      });

      map.addControl(
        new mb.default.AttributionControl({ compact: true }),
        "bottom-left"
      );

      if (interactive) {
        map.addControl(
          new mb.default.NavigationControl({ showCompass: true, visualizePitch: true }),
          "top-right"
        );
      }

      // Track open popup to close it when another is opened
      let activePopup: mapboxgl.Popup | null = null;

      map.on("load", () => {
        if (cancelled) return;

        // 3D terrain
        map.addSource("mapbox-dem", {
          type: "raster-dem",
          url: "mapbox://mapbox.mapbox-terrain-dem-v1",
          tileSize: 512,
          maxzoom: 14,
        });
        map.setTerrain({ source: "mapbox-dem", exaggeration: 1.2 });

        // 3D buildings
        const layers = map.getStyle().layers;
        const labelLayerId = layers?.find(
          (l: unknown) => {
            const layer = l as { type: string; layout?: { "text-field"?: string } };
            return layer.type === "symbol" && layer.layout?.["text-field"];
          }
        )?.id;

        map.addLayer(
          {
            id: "3d-buildings",
            source: "composite",
            "source-layer": "building",
            filter: ["==", "extrude", "true"],
            type: "fill-extrusion",
            minzoom: 13,
            paint: {
              "fill-extrusion-color": "#c8d0dc",
              "fill-extrusion-height": ["get", "height"],
              "fill-extrusion-base": ["get", "min_height"],
              "fill-extrusion-opacity": 0.7,
            },
          },
          labelLayerId
        );

        markers.forEach((marker) => {
          // Custom pin element
          const el = document.createElement("div");
          el.style.cssText = `
            width: 32px;
            height: 40px;
            cursor: pointer;
            filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
          `;
          el.innerHTML = `
            <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 0C7.163 0 0 7.163 0 16c0 12 16 24 16 24s16-12 16-24C32 7.163 24.837 0 16 0z" fill="${markerColor}"/>
              <circle cx="16" cy="15" r="6" fill="white"/>
            </svg>
          `;

          // Popup with close button
          const popup = new mb.default.Popup({
            offset: [0, -42],
            closeButton: true,
            closeOnClick: true,
            maxWidth: "260px",
            className: "ba-map-popup",
          }).setHTML(`
            <div style="padding: 8px 4px; font-family: Inter, system-ui, sans-serif;">
              <strong style="font-size: 14px; color: #1a1a1a; display: block;">${escapeHtml(marker.name)}</strong>
              <p style="font-size: 12px; color: #666; margin: 4px 0 0 0; line-height: 1.4;">${escapeHtml(marker.address)}</p>
              ${
                marker.href
                  ? `<a href="${encodeURI(marker.href)}" style="display: inline-block; margin-top: 8px; font-size: 12px; font-weight: 600; color: ${markerColor}; text-decoration: none;">Details →</a>`
                  : ""
              }
            </div>
          `);

          // Close active popup when opening a new one
          popup.on("open", () => {
            if (activePopup && activePopup !== popup) {
              activePopup.remove();
            }
            activePopup = popup;
          });

          new mb.default.Marker({
            element: el,
            anchor: "bottom",
          })
            .setLngLat([marker.lng, marker.lat])
            .setPopup(popup)
            .addTo(map);
        });

        // Fit bounds to show all markers with generous padding
        if (fitBounds && markers.length > 1) {
          const bounds = new mb.default.LngLatBounds();
          markers.forEach((m) => bounds.extend([m.lng, m.lat]));
          map.fitBounds(bounds, {
            padding: { top: 80, bottom: 80, left: 80, right: 80 },
            maxZoom: 12,
            duration: 1000,
          });
        }

        setLoaded(true);
      });

      // Close popup when clicking on the map (not on a marker)
      map.on("click", (e: unknown) => {
        const event = e as { originalEvent?: { target?: HTMLElement } };
        const target = event.originalEvent?.target;
        if (target?.closest?.(".mapboxgl-marker")) return;
        if (activePopup) {
          activePopup.remove();
          activePopup = null;
        }
      });

      mapRef.current = map;
    }

    initMap();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, markersKey, zoom, interactive, fitBounds, markerColor]);

  if (!token) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-xl bg-muted text-muted-foreground",
          className
        )}
      >
        <p className="text-sm">{t("mapUnavailable")}</p>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden rounded-xl", className)}>
      <div ref={mapContainer} className="h-full w-full" />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      )}
    </div>
  );
}

export type { MarkerData };
