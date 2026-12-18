import { Button } from "@/components/button/Button";

/**
 * Bar on top of a case in preview mode: what you see, and the way out.
 * The exit is a form (POST), so a link prefetch can never switch preview off by accident.
 */
export function PreviewBar({ draft, exitTo }: { draft: boolean; exitTo: string }) {
  return (
    <div className="sticky top-0 z-10 border-b border-line bg-surface px-6 py-3">
      {/* Never let search engines keep a preview. */}
      <meta name="robots" content="noindex, nofollow" />
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4">
        <p className="font-body text-body text-ink">
          <strong>Preview.</strong>{" "}
          {draft
            ? "This case is a draft: visitors do not see it. You see the latest saved version."
            : "This case is published. You see the latest saved version, before the site is rebuilt."}
        </p>
        <form action={`/api/preview/exit?to=${encodeURIComponent(exitTo)}`} method="post">
          <Button type="submit" variant="secondary" size="sm">
            Exit preview
          </Button>
        </form>
      </div>
    </div>
  );
}
