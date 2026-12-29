import Image from "next/image";
import photo from "./assets/about-photo.jpg";

/**
 * "About me" block of the home page: a short story in a few paragraphs and a photo.
 * Phone: photo under the text. From 640px the photo is half the width; from 1024px
 * the text takes two thirds on the left and the photo one third on the right.
 */
export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-8 overflow-x-clip px-6 lg:px-offset py-section">
      <div className="mx-auto flex max-w-page flex-col gap-6">
        <p data-reveal="item" className="font-body text-label uppercase text-accent">04 — About</p>
        <h2 data-reveal="title" className="font-display text-title text-ink">About me</h2>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-4 sm:w-4/5 lg:col-span-2 lg:w-auto">
            <p data-reveal="item" className="font-display text-lead text-ink">
              I’m a UX/UI Designer based in England with a background in international trade, Montessori education,
              and digital design.
            </p>
            <p data-reveal="item" className="font-body text-body text-ink-muted">
              Over 20 years in export operations taught me to work within established standards, manage complex
              processes, communicate effectively across teams, and maintain a high level of accuracy and attention to
              detail. Through Montessori teacher training and experience working with children aged 3–6, I developed
              strong observation skills and learned to create learning materials that support individual needs and
              encourage engagement through hands-on exploration.
            </p>
            <p data-reveal="item" className="font-body text-body text-ink-muted">
              Today, I apply these strengths to designing web and mobile experiences with clear navigation, structured
              information, and purposeful user journeys.
            </p>
          </div>
          <div data-reveal="photo-right" data-parallax="" className="relative aspect-cover overflow-hidden rounded-card sm:w-1/2 lg:w-auto">
            <Image
              src={photo}
              alt="Nataliia Soichuk smiling outdoors, with white modern architecture behind her"
              fill
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
