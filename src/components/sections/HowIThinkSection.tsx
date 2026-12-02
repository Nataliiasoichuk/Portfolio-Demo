// Draft copy, written from the site plan. Nataliia will replace it with her own words.
const steps = [
  {
    title: "Start from the person’s goal",
    text: "Before drawing screens, I write down who uses the product and what they came to do. Every later decision is checked against that goal.",
    example: "Barbershop redesign: a new client wants to see the work and book a time, so booking sits one tap away on every page.",
  },
  {
    title: "Map the whole flow first",
    text: "I sketch the full path from the first screen to the result, so gaps and extra steps show up before the visual design.",
    example: "Group fitness booking: from choosing a class to the confirmation, with what happens when the class is full.",
  },
  {
    title: "Let real limits shape the design",
    text: "Constraints are part of the brief, not an afterthought. I design for them from the first sketch.",
    example: "Personalised menu app: allergies and diets filter every dish and the shopping list, not just a settings page.",
  },
];

/**
 * "How I think" block of the home page: three steps of the design process, each with an example from a project.
 */
export function HowIThinkSection() {
  return (
    <section id="how-i-think" className="scroll-mt-8 px-6 py-section">
      <div className="mx-auto max-w-page">
        <header className="grid gap-6 border-b border-line pb-block lg:grid-cols-3 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <p className="font-body text-caption font-semibold uppercase tracking-widest text-accent">02 — Process</p>
            <h2 className="font-display text-title text-ink">How I think</h2>
          </div>
          <p className="font-body text-body text-ink-muted">
            Three habits I bring to every project, each shown on one of my study cases.
          </p>
        </header>
        <ol className="mt-block grid gap-8 lg:grid-cols-3 lg:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-4">
              <span className="font-display text-card-title text-accent">0{i + 1}</span>
              <h3 className="font-display text-card-title text-ink">{step.title}</h3>
              <p className="font-body text-body text-ink-muted">{step.text}</p>
              <p className="border-l-2 border-accent pl-4 font-body text-body text-ink">{step.example}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
