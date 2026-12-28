const links = [
  { label: "nataliiasoichuk@gmail.com", href: "mailto:nataliiasoichuk@gmail.com" },
  { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/nataliia-soichuk-474858375" },
  { label: "Facebook ↗", href: "https://facebook.com/nataliia.soichuk" },
];

/**
 * Page footer: email, LinkedIn and Facebook. One under another on phones, one row from 640px.
 */
export function Footer() {
  return (
    <footer className="px-6 lg:px-offset pb-offset">
      <Line className="mx-auto max-w-page" />
      <ul className="mx-auto flex max-w-page flex-col gap-3 pt-8 sm:flex-row sm:justify-between">
        {links.map((link) => (
          <li key={link.href} data-reveal="item">
            <a
              href={link.href}
              {...(link.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              className="inline-flex min-h-6 items-center font-body text-button text-accent hover:underline outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}import { Line } from "../line/Line";

