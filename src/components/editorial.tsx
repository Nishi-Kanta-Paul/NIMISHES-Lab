import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

/*
 * Shared building blocks for the editorial layout used on every page:
 * a page opener, numbered section openers on a 12-column grid, text links,
 * and filter tabs.
 */

/** Underlined text link with a trailing arrow. */
export const TextLink = ({ to, children, className }: { to: string; children: ReactNode; className?: string }) => (
  <Link
    to={to}
    className={cn(
      "group inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border decoration-1 underline-offset-[6px] transition-colors hover:text-primary hover:decoration-primary",
      className,
    )}
  >
    {children}
    <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
  </Link>
);

/** Mono "01 / Label" index used above section titles. */
export const SectionIndex = ({
  index,
  label,
  className,
  as: Tag = "p",
}: {
  index?: string;
  label: string;
  className?: string;
  as?: "p" | "h2" | "h3";
}) => (
  <Tag className={cn("eyebrow", className)}>
    {index && (
      <>
        <span className="text-foreground">{index}</span>
        <span className="mx-2 text-border" aria-hidden>
          /
        </span>
      </>
    )}
    {label}
  </Tag>
);

/** Page opener: a mono label, a large serif title, and an intro paragraph. */
export const PageHeader = ({
  label,
  title,
  intro,
  aside,
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
}) => (
  <section className="shell pt-12 sm:pt-20 lg:pt-24">
    <Reveal className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <p className="eyebrow flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden />
          {label}
        </p>
        <h1 className="mt-6 text-balance font-display text-[clamp(2.75rem,6vw,4.75rem)] font-normal leading-[1] tracking-[-0.03em]">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
            {intro}
          </p>
        )}
      </div>
      {aside && <div className="lg:col-span-4 lg:self-end">{aside}</div>}
    </Reveal>
  </section>
);

/** Section opener: an ink rule, a mono index, and a serif title on a 12-column grid. */
export const SectionHead = ({
  index,
  label,
  title,
  intro,
  action,
  id,
}: {
  index?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  id?: string;
}) => (
  <Reveal className="grid gap-x-8 gap-y-4 border-t border-foreground pt-6 lg:grid-cols-12">
    <SectionIndex index={index} label={label} className="lg:col-span-3 lg:pt-2" />
    <div className="lg:col-span-6">
      <h2
        id={id}
        className="text-balance font-display text-[2rem] font-normal leading-[1.1] tracking-[-0.015em] sm:text-[2.5rem]"
      >
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
    {action && <div className="lg:col-span-3 lg:pt-3 lg:text-right">{action}</div>}
  </Reveal>
);

/** Smaller opener for side-by-side columns. */
export const ColumnHead = ({
  index,
  label,
  title,
  action,
}: {
  index?: string;
  label: string;
  title: ReactNode;
  action?: ReactNode;
}) => (
  <div className="border-t border-foreground pt-6">
    <div className="flex items-baseline justify-between gap-4">
      <SectionIndex index={index} label={label} />
      {action}
    </div>
    <h2 className="mt-4 font-display text-[2rem] font-normal leading-[1.1] tracking-[-0.015em]">{title}</h2>
  </div>
);

/**
 * Underlined mono tabs with counts, for filtering a list.
 * On narrow screens the row scrolls sideways instead of wrapping onto
 * several lines. The baseline is an inset shadow so a parent toolbar can
 * draw its own (pass `shadow-none`).
 */
export const FilterTabs = <T extends string>({
  label,
  options,
  active,
  onChange,
  className,
}: {
  label: string;
  options: { value: T; count: number }[];
  active: T;
  onChange: (value: T) => void;
  className?: string;
}) => (
  <div
    role="group"
    aria-label={label}
    className={cn(
      "flex gap-x-7 overflow-x-auto shadow-[inset_0_-1px_0_hsl(var(--border))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
      className,
    )}
  >
    {options.map((o) => {
      const on = o.value === active;
      return (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={on}
          className={cn(
            "shrink-0 whitespace-nowrap py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
            on
              ? "text-foreground shadow-[inset_0_-2px_0_hsl(var(--foreground))]"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {o.value}
          <span className={cn("ml-2 lining-nums", on ? "text-primary" : "text-muted-foreground/70")}>{o.count}</span>
        </button>
      );
    })}
  </div>
);

/** Mono uppercase external link with a small arrow, used for paper and profile links. */
export const MetaLink = ({ href, children, external = true }: { href: string; children: ReactNode; external?: boolean }) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noreferrer" : undefined}
    className="inline-flex items-center gap-1 font-mono text-xs font-medium uppercase tracking-[0.1em] text-primary hover:underline hover:underline-offset-4"
  >
    {children}
    <ArrowUpRight size={13} aria-hidden />
  </a>
);
