import { setRequestLocale } from "next-intl/server";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-primary">BA Fahrschule</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Website coming soon...
      </p>
    </main>
  );
}
