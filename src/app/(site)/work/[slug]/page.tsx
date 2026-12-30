import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CaseBody, PreviewCaseBody } from "@/components/case/CaseBody";
import { Line } from "@/components/line/Line";
import { ScrollReveal } from "@/components/scroll-reveal/ScrollReveal";
import { PageIntro } from "@/components/page-intro/PageIntro";
import { PreviewBar } from "@/components/preview/PreviewBar";
import { WorkGrid } from "@/components/work/WorkGrid";
import { getPreview } from "@/lib/preview";
import { defaultShareImage } from "@/lib/seo";
import { getPreviewCase, getPublishedSummary, getPublishedWork, toCard } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

// Only published cases are built ahead of time. A draft is not in this list.
export async function generateStaticParams() {
  const work = await getPublishedWork();
  return work.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPublishedSummary(slug);
  if (!item) return {};
  const share = item.shareImage;
  return {
    title: item.name,
    description: item.summary,
    openGraph: {
      type: "article",
      siteName: "Nataliia Soichuk",
      title: item.name,
      description: item.summary,
      // The OG picture from the admin; the shared one when the case has none.
      images: [share ? { url: share.src, width: share.width, height: share.height, alt: item.name } : defaultShareImage],
    },
  };
}

// The slug is known only when the page is asked for, so the case is read inside <Suspense>.
export default function CasePage({ params }: Props) {
  return (
    <Suspense
      fallback={
        // Fills the window, so the footer does not jump down when the case arrives.
        <div className="min-h-screen px-6 lg:px-offset pb-section pt-8">
          <p className="mx-auto max-w-page font-body text-body text-ink-muted">Loading the case…</p>
        </div>
      }
    >
      <Case params={params} />
    </Suspense>
  );
}

async function Case({ params }: Props) {
  const { slug } = await params;
  // Preview mode (from the Keystatic admin) shows the newest saved version, a draft too.
  // Everyone else gets the published case, and a draft looks like a missing page.
  const preview = await getPreview();
  const previewCase = preview ? await getPreviewCase(slug, preview) : null;
  const summary = previewCase ? previewCase.summary : await getPublishedSummary(slug);
  // A missing case and a draft look the same from outside: the "not found" page.
  if (!summary) notFound();

  const all = await getPublishedWork();
  const others = all.filter((w) => w.slug !== slug);
  const meta = [
    { label: "Role", value: summary.role },
    { label: "Year", value: summary.year ? String(summary.year) : "" },
  ].filter((m) => m.value);

  return (
    <>
      {/*
       * Next.js scrolls a new page to the top only if it can measure it, and the animation wrappers
       * below have no box (`display: contents`). This empty mark at the top of the document gives it
       * one, so a case opens at the top. Back and Forward keep their own scroll position.
       */}
      <div aria-hidden className="absolute top-0" />
      {previewCase ? <PreviewBar draft={previewCase.draft} exitTo={`/work/${slug}`} /> : null}
      {/* The key replays the intro and rebuilds the title when another case opens. */}
      <ScrollReveal key={`reveal:${slug}:${summary.name}`}>
      <PageIntro key={`${slug}:${summary.name}`}>
        <article className="px-6 lg:px-offset pb-section pt-8">
          <div className="mx-auto max-w-page">
            <Link
              data-intro="button"
              href="/work"
              className="inline-flex min-h-6 items-center font-body text-button text-accent outline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent"
            >
              ← All work
            </Link>
            <header className="mt-block grid gap-6 lg:grid-cols-3">
              <div className="flex flex-col gap-4 lg:col-span-2">
                <p data-intro="text" className="font-body text-label uppercase text-accent">Case study</p>
                <h1 data-intro="title" className="font-display text-lead text-ink lg:text-heading">{summary.name}</h1>
                <p className="font-body text-body text-ink-muted">{summary.summary}</p>
              </div>
              <dl data-intro="text" className="flex flex-col gap-4">
                {meta.map((m) => (
                  <div key={m.label} className="flex flex-col gap-2">
                    <dt className="font-body text-label uppercase text-ink-muted">{m.label}</dt>
                    <dd className="font-body text-body text-ink">{m.value}</dd>
                  </div>
                ))}
                {summary.tags.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    <dt className="font-body text-label uppercase text-ink-muted">Tags</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2">
                        {summary.tags.map((tag) => (
                          <li key={tag} className="rounded-control bg-surface px-3 py-2 font-body text-caption text-ink">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </header>
            <Line className="mt-block" />
            <div className="mt-block">
              {preview && previewCase?.node ? (
                <PreviewCaseBody node={previewCase.node} preview={preview} />
              ) : (
                <CaseBody slug={slug} />
              )}
            </div>
          </div>
        </article>
      </PageIntro>
      </ScrollReveal>
      {others.length > 0 ? (
        <ScrollReveal key={`others:${slug}`}>
          <section aria-labelledby="other-work" className="px-6 lg:px-offset pb-section">
            <Line className="mx-auto max-w-page" />
            <div className="mx-auto max-w-page pt-block">
              <h2 id="other-work" data-reveal="title" className="font-display text-lead text-ink lg:text-heading">
                Other work
              </h2>
              <WorkGrid items={others.map((w) => toCard(w, all.indexOf(w)))} className="mt-block" />
            </div>
          </section>
        </ScrollReveal>
      ) : null}
    </>
  );
}
