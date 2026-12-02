import { ProjectCard, type ProjectCardProps } from "../project-card/ProjectCard";

// The case pages are not built yet, so every card is disabled for now.
// When a page exists, add its `href` and drop `disabled`.
const projects: ProjectCardProps[] = [
  { index: "01", title: "Group Fitness booking", kind: "Web platform · Study project", disabled: true },
  { index: "02", title: "Personalised menu app", kind: "Mobile app · Study project", disabled: true },
  { index: "03", title: "Barbershop redesign", kind: "Website redesign · Study project", disabled: true },
];

/**
 * "Projects" block of the home page: header and three project cards.
 */
export function ProjectsSection() {
  return (
    <section id="projects" className="px-6 py-section">
      <div className="mx-auto max-w-page">
        <header className="grid gap-6 border-b border-line pb-block lg:grid-cols-3 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <p className="font-body text-caption font-semibold uppercase tracking-widest text-accent">01 — Selected work</p>
            <h2 className="font-display text-title text-ink">Projects</h2>
          </div>
          <p className="font-body text-body text-ink-muted">
            Three study projects. Each case shows the problem, my research and design process, and the result.
          </p>
        </header>
        {/* Below 1024px the cards sit in one row and scroll sideways (swipe); from 1024px all three fit. */}
        <div
          role="region"
          aria-label="Projects, scroll sideways for more"
          tabIndex={0}
          className="-mx-6 mt-block flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto px-6 pb-4 outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.index}
              {...project}
              className={`w-4/5 shrink-0 snap-start sm:w-2/5 lg:w-auto ${i === 1 ? "lg:mt-offset" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
