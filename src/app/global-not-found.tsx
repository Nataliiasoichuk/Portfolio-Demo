import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";
import NotFound from "./(site)/not-found";

export const metadata: Metadata = {
  title: "Page not found — Nataliia Soichuk",
};

// Shown for an address that matches no page. The site has two root layouts, so
// Next.js cannot put (site)/not-found.tsx there by itself.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <NotFound />
      </body>
    </html>
  );
}
