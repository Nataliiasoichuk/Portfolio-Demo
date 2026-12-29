const steps = [
  {
    title: "Understand the Purpose",
    text: "Before designing, I identify the product’s goals, target audience, and the role it plays in solving a problem.",
  },
  {
    title: "Review Existing Solutions",
    text: "I analyse similar products and competitor solutions to identify effective patterns, common challenges, and opportunities for improvement.",
  },
  {
    title: "Create Structure",
    text: "I organise information, map user flows, and break complex tasks into clear and manageable steps before moving into interface design.",
  },
  {
    title: "Balance UX & UI",
    text: "I consider usability, project requirements, client objectives, and visual design together throughout the design process.",
  },
];

/**
 * "How I think" block of the home page: four steps of the design process.
 * One column on phones, two from 640px, four from 1024px.
 */
export function HowIThinkSection() {
  return (
    <section id="how-i-think" className="scroll-mt-8 px-6 lg:px-offset py-section">
      <div className="mx-auto max-w-page">
        <header className="grid gap-6 lg:grid-cols-3 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <p data-reveal="item" className="font-body text-label uppercase text-accent">02 — Process</p>
            <h2 data-reveal="title" className="font-display text-title text-ink">How I think</h2>
          </div>
          <p data-reveal="item" className="font-body text-body text-ink-muted">Four steps I follow in every project.</p>
        </header>
        <Line className="mt-block" />
        <ol className="mt-block grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-6">
              <Line />
              <div data-reveal="item" className="flex flex-col gap-4">
                <span className="font-display text-card-title text-accent">0{i + 1}.</span>
                <h3 className="font-display text-card-title text-ink">{step.title}</h3>
                <p className="font-body text-body text-ink-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}import { Line } from "../line/Line";

