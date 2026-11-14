import { cn } from "@/lib/utils";
import { WORDMARK } from "./logo-paths";

/**
 * The NIMISHES / LAB wordmark as outlined glyphs (no web font needed).
 * Brand navy on the light theme; the theme's foreground colour on dark, where
 * navy would disappear. Size it with a height class; width follows.
 * Exposed to assistive technology as the lab's name.
 */
const LogoWordmark = ({ className }: { className?: string }) => (
  <svg
    viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`}
    className={cn("h-7 w-auto", className)}
    role="img"
    aria-label="NIMISHES Lab"
    focusable="false"
  >
    <path d={WORDMARK.name.d} fill={WORDMARK.name.color} className="dark:fill-foreground" />
    <path d={WORDMARK.lab.d} fill={WORDMARK.lab.color} className="dark:fill-foreground" />
  </svg>
);

export default LogoWordmark;
