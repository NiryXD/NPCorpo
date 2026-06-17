import { cn } from "@/lib/utils";

/**
 * Mono uppercase section label with the house `//` prefix, e.g. `// products`.
 * The prefix is rendered as a string (not a JSX text node) so it isn't mistaken
 * for a comment.
 */
export function Eyebrow({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return <p className={cn("eyebrow", className)}>{`// ${children}`}</p>;
}
