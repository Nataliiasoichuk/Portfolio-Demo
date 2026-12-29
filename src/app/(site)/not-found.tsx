import { NotFoundScene } from "@/components/not-found-scene/NotFoundScene";
import { SiteHeader } from "@/components/site-header/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <NotFoundScene />
      </main>
    </>
  );
}
