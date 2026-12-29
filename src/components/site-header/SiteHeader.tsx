import Link from "next/link";
import { Nav, type NavItem } from "../nav/Nav";
import { PageIntro } from "../page-intro/PageIntro";

export type SiteHeaderProps = {
  /** Which menu item is the current page. */
  current?: "work";
  className?: string;
};

/**
 * Header of the inner pages: logo that leads home and the main menu.
 * The home page has its own header inside the first screen.
 */
export function SiteHeader({ current, className = "" }: SiteHeaderProps) {
  const items: NavItem[] = [
    { label: "Work", href: "/work", active: current === "work" },
    { label: "About Me", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];
  return (
    <header className={`px-6 lg:px-offset py-6 ${className}`}>
      <div className="mx-auto flex max-w-page items-center justify-between gap-6">
        <PageIntro>
          <Link
            href="/"
            aria-label="Nataliia Soichuk, home"
            data-intro="logo"
            className="font-display text-logo text-ink outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
          >
            NS<span className="text-accent">.</span>
          </Link>
        </PageIntro>
        <Nav items={items} />
      </div>
    </header>
  );
}
