export type LineProps = {
  className?: string;
};

/**
 * Decorative divider. Inside `ScrollReveal` it draws itself from left to right.
 */
export function Line({ className = "" }: LineProps) {
  return <span aria-hidden data-reveal="line" className={`block h-px w-full shrink-0 bg-line ${className}`} />;
}
