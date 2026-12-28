import { DropRipples } from "../drop-ripples/DropRipples";
import { Button } from "../button/Button";
import { ProjectCard, type ProjectCardProps } from "../project-card/ProjectCard";

// Shown when no cases are passed in (for example in Storybook): the cases are not built yet,
// so every card is disabled.
const placeholders: ProjectCardProps[] = [
  { index: "01", title: "Group Fitness booking", kind: "Web platform · Study project", disabled: true },
  { index: "02", title: "Personalised menu app", kind: "Mobile app · Study project", disabled: true },
  { index: "03", title: "Barbershop redesign", kind: "Website redesign · Study project", disabled: true },
];

export type ProjectsSectionProps = {
  /** Published cases for the cards, in order. Without them three disabled placeholders are shown. */
  projects?: ProjectCardProps[];
};

/**
 * "Projects" block of the home page: header, project cards and a link to all work.
 * The page gives it the published cases from Keystatic.
 */
export function ProjectsSection({ projects = placeholders }: ProjectsSectionProps) {
  return (
    <section id="projects" className="relative px-6 lg:px-offset py-section">
      <DropRipples />
      <div className="mx-auto max-w-page">
        <header className="grid gap-6 lg:grid-cols-3 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <p data-reveal="item" className="font-body text-label uppercase text-accent">01 — Selected work</p>
            <h2 data-reveal="title" className="font-display text-title text-ink">Projects</h2>
          </div>
          <p data-reveal="item" className="font-body text-body text-ink-muted">
            Study projects. Each case shows the problem, my design process, and the result.
          </p>
        </header>
        {/* No sideways scrolling: one card per row on phones, two from 640px, three from 1024px. */}
        <div className="mt-section grid gap-x-6 gap-y-section sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.index} {...project} dropTarget className={i === 1 ? "lg:mt-offset" : ""} />
          ))}
        </div>
        <div data-reveal="item" className="mt-block">
          <Button href="/work" variant="secondary" arrow>
            All work
          </Button>
        </div>
      </div>
    </section>
  );
}
