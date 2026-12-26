import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { HangingLeaves } from "../hanging-branch/HangingLeaves";

export type ProjectCardProps = {
  /** Two-digit number shown before the title, for example "01". */
  index: string;
  /** Project name. */
  title: string;
  /** Short description of the kind of project, for example "Web platform · Study project". */
  kind?: string;
  /** Your role in the project, for example "UX/UI Designer". Shown with the year. */
  role?: string;
  /** Year of the project. */
  year?: number | null;
  /** Platform and industry marks, for example ["Mobile", "Fitness"]. */
  tags?: string[];
  /** Short text under the title. */
  description?: string;
  /** Address of the case page. Without it, or with `disabled`, the card is not clickable. */
  href?: string;
  /** Cover picture. Without it a placeholder is shown. Import the file from `src/assets`. */
  cover?: StaticImageData;
  /** Alternative text of the cover. Leave empty if the title already says it. */
  coverAlt?: string;
  /** Load the cover first. Use it for cards that are visible without scrolling. */
  priority?: boolean;
  /** Case page is not ready yet: shows "Case coming soon" and no link. */
  disabled?: boolean;
  /** The cover hangs on two leaves, for `HangingBranch`. The cover then does not drift on scroll. */
  hanging?: boolean;
  className?: string;
};

const focus = "outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent";

/**
 * Card of one portfolio project: cover, number, title, kind and a link to the case.
 */
export function ProjectCard({
  index,
  title,
  kind,
  role,
  year,
  tags = [],
  description,
  href,
  cover,
  coverAlt = "",
  priority = false,
  disabled = false,
  hanging = false,
  className = "",
}: ProjectCardProps) {
  const isLink = Boolean(href) && !disabled;
  const roleYear = [role, year].filter(Boolean).join(" · ");
  const body = (
    <>
      <div data-hang={hanging ? "" : undefined} className="relative">
      {hanging ? <HangingLeaves /> : null}
        <div
          data-reveal="photo"
          data-parallax={hanging ? undefined : ""}
          className="relative flex aspect-cover w-full items-center justify-center overflow-hidden rounded-card bg-surface">
          {cover ? (
            <Image src={cover} alt={coverAlt} fill priority={priority} sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
          ) : (
            <span className="font-body text-caption uppercase text-ink">Project cover · mockup</span>
          )}
        </div>
      </div>
      <div className="flex gap-4">
        <span className="font-display text-card-title text-accent">{index}</span>
        <div className="flex flex-1 flex-col gap-2">
          <span className={`font-display text-card-title text-ink ${isLink ? "group-hover:underline" : ""}`}>{title}</span>
          {kind ? <span className="font-body text-body text-ink-muted">{kind}</span> : null}
          {roleYear ? <span className="font-body text-body text-ink-muted">{roleYear}</span> : null}
          {tags.length > 0 ? (
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {tags.map((tag) => (
                <li key={tag} className="rounded-control bg-surface px-3 py-2 font-body text-caption text-ink">
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
          {description ? <span className="font-body text-body text-ink-muted">{description}</span> : null}
          <span className={`font-body text-button ${isLink ? "text-accent" : "text-ink-muted"}`}>
            {isLink ? "View case →" : "Case coming soon"}
          </span>
        </div>
      </div>
    </>
  );
  const layout = `group flex flex-col gap-6 ${className}`;

  return isLink ? (
    <Link data-reveal="item" href={href as string} className={`${layout} ${focus}`}>
      {body}
    </Link>
  ) : (
    <div data-reveal="item" aria-disabled="true" className={layout}>
      {body}
    </div>
  );
}
