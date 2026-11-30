import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, type MotionStyle } from "framer-motion";
import { useState } from "react";
import { projects } from "../data/projects";
import { shufflePlacements, workMeta, type Placement } from "../data/layout";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Prem Dusara" },
      { name: "description", content: "Selected films, campaigns and creative direction by Prem Dusara." },
      { property: "og:title", content: "Work — Prem Dusara" },
      { property: "og:description", content: "Selected films, campaigns and creative direction by Prem Dusara." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

const initial: Placement[] = projects.map((p) => workMeta[p.slug]!.place);

function WorkPage() {
  const [places, setPlaces] = useState<Placement[]>(initial);
  const [label, setLabel] = useState("Select a project");

  return (
    <div className="min-h-screen bg-paper pt-(--header-total-height)">
      <section className="flex min-h-[calc(100svh-var(--header-total-height))] flex-col justify-between px-(--page-padding) pb-6 pt-4 lg:h-[calc(100svh-var(--header-total-height))] lg:min-h-0 lg:overflow-hidden lg:pt-3">
        <div className="my-auto flex w-full flex-1 items-center justify-center py-2">
          <div className="work-mosaic mx-auto grid w-full max-w-[1440px] gap-2.5 sm:gap-3">
            {projects.map((p, i) => {
              const pl = places[i]!;
              const meta = workMeta[p.slug];
              const style = {
                "--col-sm": pl.sm.col,
                "--row-sm": pl.sm.row,
                "--col-md": pl.md.col,
                "--row-md": pl.md.row,
                "--col-lg": pl.lg.col,
                "--row-lg": pl.lg.row,
              } as unknown as MotionStyle;
              return (
                <motion.div key={p.slug} layout transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="work-tile" style={style}>
                  <Link
                    to="/work/$slug"
                    params={{ slug: p.slug }}
                    onMouseEnter={() => setLabel(`${p.title} — ${meta?.role ?? ""}, ${p.year}`)}
                    onMouseLeave={() => setLabel("Select a project")}
                    onFocus={() => setLabel(`${p.title} — ${meta?.role ?? ""}, ${p.year}`)}
                    onBlur={() => setLabel("Select a project")}
                    className="group relative block aspect-[5/7] w-full overflow-hidden bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <img
                      src={p.thumb}
                      alt={p.title}
                      loading={i < 6 ? "eager" : "lazy"}
                      width={2058}
                      height={2880}
                      className="h-full w-full object-cover grayscale transition-[filter,transform] duration-500 group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-visible:grayscale-0"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end bg-linear-to-t from-ink/80 via-ink/30 to-transparent p-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-3">
                      <span className="truncate text-xs font-medium leading-tight tracking-[-0.01em] text-paper">{p.title}</span>
                      <span className="mt-0.5 text-[10px] leading-tight text-paper/70">{p.year}</span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
        <div className="mx-auto mt-4 flex w-full max-w-[1440px] shrink-0 items-center justify-between gap-4 border-t border-ink/10 pt-3.5 text-[11px] tracking-[0.04em] text-ink/60">
          <span className="shrink-0 font-medium text-ink">
            Work <span className="text-ink/40">({projects.length})</span>
          </span>
          <span aria-live="polite" className="hidden truncate text-center text-ink/80 sm:block">
            {label}
          </span>
          <button
            type="button"
            onClick={() => setPlaces(shufflePlacements(projects.length))}
            className="shrink-0 cursor-pointer uppercase tracking-[0.14em] text-ink/60 transition-colors hover:text-ink"
          >
            Shuffle
          </button>
        </div>
      </section>
    </div>
  );
}
