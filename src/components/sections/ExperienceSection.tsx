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
    text: "User flows, wireframes, prototypes, and interface design for web and mobile experiences.",
  },
];

/**
 * "What I bring" block of the home page: strengths from the earlier career, backed by facts.
 */
export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-8 px-6 lg:px-offset py-section">
      <div className="mx-auto max-w-page">
        <header className="grid gap-6 lg:grid-cols-3 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <p data-reveal="item" className="font-body text-label uppercase text-accent">03 — Experience</p>
            <h2 data-reveal="title" className="font-display text-title text-ink">What I bring</h2>
          </div>
          <p data-reveal="item" className="font-body text-body text-ink-muted">
            Different experiences, one transferable skill set.
          </p>
        </header>
        <Line className="mt-block" />
        <ul className="mt-block grid gap-8 lg:grid-cols-3 lg:gap-6">
          {strengths.map((item) => (
            <li key={item.title} className="flex flex-col gap-6">
              <Line />
              <div data-reveal="item" className="flex flex-col gap-4">
                <h3 className="font-display text-card-title text-ink">{item.title}</h3>
                <p className="font-body text-body text-ink-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}import { Line } from "../line/Line";

