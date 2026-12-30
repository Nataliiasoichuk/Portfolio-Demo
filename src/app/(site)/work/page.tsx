import type { Metadata } from "next";
import { Line } from "@/components/line/Line";
import { ScrollReveal } from "@/components/scroll-reveal/ScrollReveal";
import { PageIntro } from "@/components/page-intro/PageIntro";
import { WorkGrid } from "@/components/work/WorkGrid";
import { defaultShareImage } from "@/lib/seo";
import { getPublishedWork, toCard } from "@/lib/work";

const title = "Work — Nataliia Soichuk";
const description = "UX/UI case studies by Nataliia Soichuk: the problem, the design process and the result.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", siteName: "Nataliia Soichuk", title, description, images: [defaultShareImage] },
};

export default async function WorkPage() {
  const work = await getPublishedWork();
  return (
    <>
    {/* Gives Next.js a box to measure, so the page opens at the top (see `[slug]/page.tsx`). */}
    <div aria-hidden className="absolute top-0" />
    <ScrollReveal>
    <PageIntro>
      <section className="px-6 lg:px-offset pb-section pt-8">
        <div className="mx-auto max-w-page">
          <header className="grid gap-6 lg:grid-cols-3 lg:items-end">
            <div className="flex flex-col gap-4 lg:col-span-2">
              <p data-intro="text" className="font-body text-label uppercase text-accent">Selected work</p>
              <h1 data-intro="title" className="font-display text-heading text-ink lg:text-title">Work</h1>
            </div>
            <p className="font-body text-body text-ink-muted">
              Study projects. Each case shows the problem, my design process and the result.
            </p>
          </header>
          {/* On the first screen the line and the cards are visible at once; cards further down appear on scroll. */}
          <div data-reveal-below-only="" className="contents">
            <Line className="mt-block" />
            {work.length > 0 ? (
              <WorkGrid items={work.map(toCard)} priorityCount={3} className="mt-block" />
            ) : (
              <p className="mt-block font-body text-body text-ink-muted">New cases are coming soon.</p>
            )}
          </div>
        </div>
      </section>
    </PageIntro>
    </ScrollReveal>
    </>
  );
}
