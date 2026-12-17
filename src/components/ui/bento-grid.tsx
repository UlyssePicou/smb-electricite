import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Adapted from 21st.dev Bento Grid (@my/components/bento-grid, id 47373)
 * and Kokonut UI Bento Grid (@kokonutd/components/bento-grid, id 622).
 * Clean hover elevation without cursor-following spotlight circle.
 */

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_OUT_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";

export type BentoSpan = 1 | 2 | 3;

export interface BentoGridProps {
  children: ReactNode;
  columns?: 2 | 3;
  animateOnView?: boolean;
  className?: string;
}

const GRID_COLS: Record<2 | 3, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
};

const COL_SPAN: Record<BentoSpan, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
};

export function BentoGrid({
  children,
  columns = 3,
  animateOnView = true,
  className,
}: BentoGridProps) {
  return (
    <motion.div
      initial={animateOnView ? "hidden" : false}
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      className={cn(
        "grid grid-cols-1 gap-6 md:grid-cols-2",
        GRID_COLS[columns],
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export interface BentoCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  badge: string;
  tags?: string[];
  visual: ReactNode;
  cta?: string;
  onClick?: () => void;
  colSpan?: BentoSpan;
  className?: string;
}

export function BentoCard({
  title,
  description,
  icon,
  badge,
  tags,
  visual,
  cta = "Demander un devis",
  onClick,
  colSpan = 1,
  className,
}: BentoCardProps) {
  const reduce = useReducedMotion();

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: EASE_OUT },
    },
  };

  return (
    <motion.article
      variants={itemVariants}
      className={cn(
        "group/bento relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg hover:shadow-slate-900/6",
        COL_SPAN[colSpan],
        className
      )}
    >
      {/* Visual slot */}
      <div className="relative overflow-hidden border-b border-slate-100 bg-slate-50">
        <div
          className={cn(
            "h-52 w-full sm:h-56 transition-transform duration-500",
            !reduce && "group-hover/bento:scale-[1.03]"
          )}
          style={{ transitionTimingFunction: EASE_OUT_CSS }}
        >
          {visual}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/12 via-transparent to-transparent" />
        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/92 px-3 py-1 text-xs font-semibold text-foreground shadow-xs backdrop-blur-md">
          <span
            className="size-1.5 rounded-full bg-primary"
            aria-hidden="true"
          />
          {badge}
        </span>
      </div>

      {/* Content */}
      <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-start gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-accent text-primary transition-colors duration-200 group-hover/bento:bg-primary group-hover/bento:text-white">
              {icon}
            </span>
            <h3 className="pt-0.5 text-lg font-bold leading-snug tracking-tight text-foreground">
              {title}
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          {tags && tags.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          {onClick ? (
            <button
              type="button"
              onClick={onClick}
              className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-primary transition-colors hover:text-[#214566] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 after:absolute after:inset-0 after:z-10 after:content-[''] cursor-pointer"
            >
              <span>{cta}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover/bento:translate-x-1"
              />
            </button>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
