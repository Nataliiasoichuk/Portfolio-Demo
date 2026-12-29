"use client";

import { Line } from "../line/Line";
import { ContactForm } from "../contact-form/ContactForm";
import { sendMessage } from "@/lib/sendMessage";

const email = "nataliiasoichuk@gmail.com";

/**
 * "Contact" block of the home page: heading, short text and email on the left, the form on the right
 * (one column below 1024px). The "Contact Me" button of the first screen leads here.
 */
export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-8 px-6 lg:px-offset py-section">
      <Line className="mx-auto max-w-page" />
      <div className="mx-auto grid max-w-page gap-block pt-block lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-4 sm:w-4/5 lg:col-span-5 lg:w-auto">
          <p data-reveal="item" className="font-body text-label uppercase text-accent">05 — Contact</p>
          <h2 data-reveal="title" className="font-display text-title text-ink">Get in touch</h2>
          <p data-reveal="item" className="mt-2 font-body text-button text-ink">
            Currently open to Junior UX/UI Designer opportunities, paid internships, and freelance collaborations.
          </p>
          <p data-reveal="item" className="font-body text-body text-ink-muted">
            Looking for a junior UX/UI designer, or want to talk about a project? Leave a message and I’ll reply
            within two working days.
          </p>
          <div data-reveal="item" className="mt-4 flex flex-col gap-2">
            <p className="font-body text-caption text-ink-muted">Or write directly</p>
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-6 items-center self-start font-body text-button text-accent underline underline-offset-4 outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
            >
              {email}
            </a>
          </div>
        </div>
        <ContactForm onSend={sendMessage} fallbackEmail={email} className="sm:w-4/5 lg:col-span-7 lg:w-auto" />
      </div>
    </section>
  );
}
