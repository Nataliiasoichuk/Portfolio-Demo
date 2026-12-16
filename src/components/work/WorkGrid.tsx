import { ProjectCard, type ProjectCardProps } from "../project-card/ProjectCard";

export type WorkGridProps = {
  /** Cards to show, in order. */
  items: ProjectCardProps[];
  /** How many first covers to load with priority: the ones visible without scrolling. */
  priorityCount?: number;
  className?: string;
};

/**
 * Grid of project cards. No sideways scrolling: one card per row on phones,
 * two from 640px, three from 1024px.
 */
export function WorkGrid({ items, priorityCount = 0, className = "" }: WorkGridProps) {
  return (
    <div className={`grid gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 ${className}`}>
      {items.map((item, i) => (
        <ProjectCard key={item.index} priority={i < priorityCount} {...item} />
      ))}
    </div>
  );
}
