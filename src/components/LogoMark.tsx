import { cn } from "@/lib/utils";
import { MARK } from "./logo-paths";

/**
 * The NIMISHES Lab mark (zig-zag + corner), drawn inline so it stays sharp at
 * any size. Geometry comes from logo/nimishes-lab-parts.tex via
 * logo/export_web_assets.py. Size it with a height class; width follows.
 * Decorative: always place it next to the lab's name (see LogoWordmark).
 */
const LogoMark = ({ className }: { className?: string }) => (
  <svg
    viewBox={`0 0 ${MARK.width} ${MARK.height}`}
    className={cn("h-8 w-auto", className)}
    fill="none"
    stroke={MARK.color}
    strokeWidth={MARK.strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {MARK.polylines.map((points) => (
      <polyline key={points} points={points} />
    ))}
  </svg>
);

export default LogoMark;
