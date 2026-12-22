import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header/SiteHeader";
import { ScrollReveal } from "@/components/scroll-reveal/ScrollReveal";
import { Footer } from "@/components/sections/Footer";

export default function WorkLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader current="work" />
      <main>{children}</main>
      <ScrollReveal>
        <Footer />
      </ScrollReveal>
    </>
  );
}
