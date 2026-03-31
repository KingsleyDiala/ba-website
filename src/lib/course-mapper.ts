/**
 * Server-safe course mapping utilities.
 * Separated from the "use client" course-tabs component
 * so these can be called from Server Components.
 */

import type { Course as ApiCourse } from "@/types/api";

export type CourseDisplay = {
  classId: string;
  name: string;
  description: string;
  category: "car" | "motorcycle" | "truck" | "bus" | "boat" | "drone" | "tractor" | "seminar" | "qualification" | "other";
  baseFee: number;
  perLesson: number;
  theory: number;
  highway: number;
  rural: number;
  night: number;
  transmission?: "manual" | "automatic" | "both";
  popular?: boolean;
};

export const FALLBACK_COURSES: CourseDisplay[] = [
  // PKW
  { classId: "B", name: "Klasse B", description: "PKW-Führerschein", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "manual", popular: true },
  { classId: "BA", name: "Klasse BA", description: "PKW mit Automatikgetriebe", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "automatic" },
  { classId: "B197", name: "Klasse B197", description: "PKW mit Schalt- und Automatikgetriebe", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "both" },
  { classId: "BF17", name: "Klasse BF17", description: "Begleitetes Fahren ab 17", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "manual" },
  { classId: "BE", name: "Klasse BE", description: "PKW mit Anhänger bis 7.000 kg", category: "car", baseFee: 299, perLesson: 65, theory: 0, highway: 1, rural: 3, night: 1 },
  { classId: "B96", name: "Klasse B96", description: "PKW mit Anhänger bis 4.250 kg", category: "car", baseFee: 299, perLesson: 65, theory: 2, highway: 0, rural: 0, night: 0 },
  // Motorrad
  { classId: "A", name: "Klasse A", description: "Motorradführerschein für unbegrenzte Leistung", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 16, highway: 4, rural: 5, night: 3 },
  { classId: "A1", name: "Klasse A1", description: "Motorradführerschein bis 125 cm³", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 16, highway: 4, rural: 5, night: 3 },
  { classId: "A2", name: "Klasse A2", description: "Motorradführerschein bis 35 kW", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 16, highway: 4, rural: 5, night: 3 },
  { classId: "AM", name: "Klasse AM", description: "Rollerschein bis 45 km/h", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 14, highway: 0, rural: 0, night: 0 },
  { classId: "MO", name: "Mofa", description: "Mofa-Führerschein", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 6, highway: 0, rural: 0, night: 0 },
  // LKW
  { classId: "C", name: "Klasse C", description: "LKW-Führerschein", category: "truck", baseFee: 399, perLesson: 115, theory: 16, highway: 2, rural: 5, night: 3 },
  { classId: "C1", name: "Klasse C1", description: "LKW bis 7,5 t", category: "truck", baseFee: 399, perLesson: 115, theory: 12, highway: 1, rural: 3, night: 1 },
  { classId: "CE", name: "Klasse CE", description: "LKW mit Anhänger", category: "truck", baseFee: 399, perLesson: 115, theory: 4, highway: 2, rural: 5, night: 3 },
  { classId: "C1E", name: "Klasse C1E", description: "LKW bis 7,5 t mit Anhänger", category: "truck", baseFee: 399, perLesson: 115, theory: 4, highway: 1, rural: 3, night: 1 },
  // Bus
  { classId: "D", name: "Klasse D", description: "Bus-Führerschein", category: "bus", baseFee: 449, perLesson: 125, theory: 24, highway: 4, rural: 8, night: 4 },
  { classId: "D1", name: "Klasse D1", description: "Kleinbus bis 16 Plätze", category: "bus", baseFee: 449, perLesson: 125, theory: 16, highway: 2, rural: 4, night: 2 },
  { classId: "DE", name: "Klasse DE", description: "Bus mit Anhänger", category: "bus", baseFee: 449, perLesson: 125, theory: 4, highway: 2, rural: 4, night: 2 },
];

type CategoryKey = "car" | "motorcycle" | "truck" | "bus" | "boat" | "drone" | "tractor" | "seminar" | "qualification" | "other";

/** Derive category from API course category string */
function mapCategory(apiCategory: string): CategoryKey {
  const lower = apiCategory.toLowerCase();
  if (lower.includes("motorrad") || lower.includes("motorcycle")) return "motorcycle";
  if (lower.includes("lkw") || lower.includes("truck")) return "truck";
  if (lower.includes("bus")) return "bus";
  if (lower.includes("boot") || lower.includes("boat")) return "boat";
  if (lower.includes("drohne") || lower.includes("drone")) return "drone";
  if (lower.includes("traktor") || lower.includes("tractor")) return "tractor";
  if (lower.includes("seminar")) return "seminar";
  if (lower.includes("qualifikation") || lower.includes("qualification")) return "qualification";
  if (lower.includes("sonstig") || lower.includes("other")) return "other";
  if (lower.includes("pkw") || lower.includes("car")) return "car";
  return "other";
}

/**
 * Extract pricing from API price_items.
 * Looks for standard price list items matching known description patterns.
 */
function extractPricing(apiCourse: ApiCourse): { baseFee: number; perLesson: number } {
  const items = apiCourse.price_items.filter(
    (pi) => pi.price_list.is_standard
  );

  let baseFee = 0;
  let perLesson = 0;

  for (const item of items) {
    const desc = item.description.toLowerCase();
    // Match only the plain base fee (e.g. "Grundbetrag - B"), not variants
    // like "Grundbetrag Wiedererteilung", "Grundbetrag Aufstieg", etc.
    if (/^grundbetrag\s*-/.test(desc) || /^grundgebühr\s*-/.test(desc) || /^base\s*fee\s*-/.test(desc)) {
      baseFee = item.main_class_price;
    } else if (desc.includes("übungsfahrt") || desc.includes("fahrstunde") || desc.includes("lesson")) {
      perLesson = item.main_class_price;
    }
  }

  return { baseFee, perLesson };
}

/**
 * Merge API course data into the fallback structure.
 * API provides real pricing; fallback provides training hours and other metadata.
 */
export function mergeApiCourses(apiCourses: ApiCourse[]): CourseDisplay[] {
  // Build a map of fallback courses by classId for quick lookup
  const fallbackMap = new Map<string, CourseDisplay>();
  for (const c of FALLBACK_COURSES) {
    fallbackMap.set(c.classId, c);
  }

  const merged: CourseDisplay[] = [];
  const usedClassIds = new Set<string>();

  for (const api of apiCourses) {
    // Try to match by name (e.g., "Klasse B" -> classId "B")
    const classId = api.name.replace(/^Klasse\s*/i, "").trim();
    const fallback = fallbackMap.get(classId);

    if (fallback) {
      // Overlay API pricing onto fallback structure
      const { baseFee, perLesson } = extractPricing(api);
      merged.push({
        ...fallback,
        name: api.name || fallback.name,
        description: api.description || fallback.description,
        baseFee,
        perLesson,
      });
      usedClassIds.add(classId);
    } else {
      // New course from API not in fallback — create display entry
      const { baseFee, perLesson } = extractPricing(api);
      merged.push({
        classId: classId || api.id,
        name: api.name,
        description: api.description,
        category: mapCategory(api.category),
        baseFee,
        perLesson,
        theory: 0,
        highway: 0,
        rural: 0,
        night: 0,
      });
      usedClassIds.add(classId || api.id);
    }
  }

  return merged;
}
