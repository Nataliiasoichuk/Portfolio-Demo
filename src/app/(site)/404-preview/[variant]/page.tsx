import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotFoundScene } from "@/components/not-found-scene/NotFoundScene";
import { SiteHeader } from "@/components/site-header/SiteHeader";
import { getPublishedWork, toCard } from "@/lib/work";

// Temporary pages to choose a design of the 404 screen: /404-preview/drop and /404-preview/bud.
// Delete this folder once a variant is chosen.
export const metadata: Metadata = { title: "404 preview", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return [{ variant: "drop" }, { variant: "bud" }];
}

export default async function Preview({ params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  if (variant !== "drop" && variant !== "bud") notFound();
  const projects = variant === "drop" ? (await getPublishedWork()).slice(0, 3).map(toCard) : [];
  return (
    <>
      <SiteHeader />
      <main>
        <NotFoundScene variant={variant} projects={projects} />
      </main>
    </>
  );
}
