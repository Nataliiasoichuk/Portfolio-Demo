/**
 * "About me" block of the home page: a short story in a few sentences, text only
 * (the portrait is already on the first screen). Draft copy from the site plan.
 */
export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-8 px-6 py-section">
      <div className="mx-auto flex max-w-page flex-col gap-6">
        <p className="font-body text-caption font-semibold uppercase tracking-widest text-accent">04 — About</p>
        <h2 className="font-display text-title text-ink">About me</h2>
        <div className="flex flex-col gap-4 sm:w-4/5 lg:w-2/3">
          <p className="font-display text-lead text-ink">
            I spent more than 20 years at a grain trading company in Ukraine, as deputy head of the export contracts
            department.
          </p>
          <p className="font-body text-body text-ink-muted">
            After moving to England I earned an MMI diploma and worked as a Montessori teacher. My lifelong love of
            design — interiors, gardens, crafts and drawing — led me to UX/UI, and I completed the GoIT UX/UI design
            course. Now I am looking for a full-time junior role, remote.
          </p>
        </div>
      </div>
    </section>
  );
}
