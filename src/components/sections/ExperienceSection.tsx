const strengths = [
  {
    title: "International Trade",
    text: "20+ years working within established processes, standards, and stakeholder expectations.",
  },
  {
    title: "Montessori Education",
    text: "Observation, adaptability, and creating materials tailored to individual learning needs.",
  },
  {
    title: "UX/UI Design",
    text: "User flows, wireframes, prototypes, and interface design for web and mobile experience",
  },
];

/**
 * "What I bring" block of the home page: strengths from the earlier career, backed by facts.
 */
export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-8 px-6 py-section">
      <div className="mx-auto max-w-page">
        <header className="grid gap-6 border-b border-line pb-block lg:grid-cols-3 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <p className="font-body text-caption font-semibold uppercase tracking-widest text-accent">03 — Experience</p>
            <h2 className="font-display text-title text-ink">What I bring</h2>
          </div>
          <p className="font-body text-body text-ink-muted">
            A long career before design is not a gap. Here is what it gives a team.
          </p>
        </header>
        <ul className="mt-block grid gap-8 lg:grid-cols-3 lg:gap-6">
          {strengths.map((item) => (
            <li key={item.title} className="flex flex-col gap-4 border-t border-line pt-6">
              <h3 className="font-display text-card-title text-ink">{item.title}</h3>
              <p className="font-body text-body text-ink-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
