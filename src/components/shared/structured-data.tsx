export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

type BreadcrumbItem = { name: string; href?: string };

/**
 * Generates BreadcrumbList JSON-LD structured data.
 * Items should be in order from root → current page.
 * The last item is treated as the current page (no URL).
 */
export function BreadcrumbStructuredData({
  items,
  baseUrl = "https://ba-fahrschule.de",
}: {
  items: BreadcrumbItem[];
  baseUrl?: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.href ? { item: `${baseUrl}${item.href}` } : {}),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
