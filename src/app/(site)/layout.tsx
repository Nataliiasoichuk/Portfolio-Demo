import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fontVariables } from "../fonts";
import "../globals.css";
import { FloatingActions } from "@/components/floating-actions/FloatingActions";
import { defaultShareImage } from "@/lib/seo";

// Address of the live site, so that share pictures get a full link.
const siteUrl = "https://portfolio-demo-pi-rust.vercel.app";

const homeTitle = "Nataliia Soichuk — UX/UI Designer Portfolio";
const homeDescription =
  "Portfolio of Nataliia Soichuk, junior UX/UI designer. Three study projects and the thinking behind them.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: homeTitle,
  description: homeDescription,
  openGraph: {
    type: "website",
    siteName: "Nataliia Soichuk",
    title: homeTitle,
    description: homeDescription,
    images: [defaultShareImage],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        {children}
        <FloatingActions />
      </body>
    </html>
  );
}
