import { SiteHeader } from "@/components/site-header/SiteHeader";
import { Button } from "@/components/button/Button";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="px-6 pb-section pt-section">
        <div className="mx-auto flex max-w-page flex-col items-start gap-6">
          <p className="font-body text-label uppercase text-accent">404</p>
          <h1 className="font-display text-heading text-ink">Page not found</h1>
          <p className="font-body text-body text-ink-muted">This page does not exist or is not published yet.</p>
          <Button href="/work" arrow>
            See all work
          </Button>
        </div>
      </main>
    </>
  );
}
