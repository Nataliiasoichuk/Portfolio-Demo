import { SiteHeader } from "@/components/site-header/SiteHeader";
import { Button } from "@/components/button/Button";
import { PageIntro } from "@/components/page-intro/PageIntro";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <PageIntro>
        <main className="px-6 lg:px-offset pb-section pt-section">
          <div className="mx-auto flex max-w-page flex-col items-start gap-6">
            <p data-intro="text" className="font-body text-label uppercase text-accent">404</p>
            <h1 data-intro="title" className="font-display text-heading text-ink">Page not found</h1>
            <p data-intro="text" className="font-body text-body text-ink-muted">This page does not exist or is not published yet.</p>
            <div data-intro="button">
              <Button href="/work" arrow>
                See all work
              </Button>
            </div>
          </div>
        </main>
      </PageIntro>
    </>
  );
}
