import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "../data/projects";
import { VideoPlayer } from "../components/site/VideoPlayer";
import { Reveal } from "../components/site/Reveal";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    if (!p) return { meta: [{ title: "Project not found — Prem Dusara" }, { name: "robots", content: "noindex" }] };
    const role = p.credits.find((c) => c.label === "Project")?.values[0] ?? "Film";
    const desc = `${p.title} (${p.year}) — ${role} by Prem Dusara.`;
    const img = p.heroImage ?? p.stills[0] ?? p.thumb;
    return {
      meta: [
        { title: `${p.title} — Prem Dusara` },
        { name: "description", content: desc },
        { property: "og:title", content: `${p.title} — Prem Dusara` },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:image", content: img },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: img },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-paper px-(--page-padding) text-center">
      <h1 className="text-3xl font-medium">Project not found</h1>
      <Link to="/work" className="text-xs font-medium uppercase tracking-widest underline">
        View all work
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-paper">
      <p>This project couldn't load.</p>
    </div>
  ),
  component: ProjectPage,
});

function Stills({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const go = (i: number) => {
    const el = track.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setIndex(Number((e.target as HTMLElement).dataset["index"] ?? 0));
        }
      },
      { root, threshold: 0.6 },
    );
    Array.from(root.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  if (project.stills.length === 0) return null;
  return (
    <section aria-label={`${project.title} stills`} className="bg-paper pb-16 md:pb-24">
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[7vw] [scrollbar-width:none] sm:px-[16vw] lg:px-[21vw] [&::-webkit-scrollbar]:hidden"
      >
        {project.stills.map((src, i) => (
          <div key={i} data-index={i} className="w-[86vw] shrink-0 snap-center sm:w-[68vw] lg:w-[58vw]">
            <img
              src={src}
              alt={`${project.title} still ${i + 1}`}
              loading={i < 2 ? "eager" : "lazy"}
              width={1920}
              height={1080}
              className="aspect-video w-full cursor-pointer object-cover"
              onClick={() => go(i)}
            />
          </div>
        ))}
      </div>
      <div role="tablist" aria-label="Stills pagination" className="mt-6 flex justify-center gap-2">
        {project.stills.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-label={`View still ${i + 1}`}
            aria-selected={i === index}
            onClick={() => go(i)}
            className={`h-[2px] transition-all duration-300 ${i === index ? "w-8 bg-ink" : "w-4 bg-ink/20 hover:bg-ink/50"}`}
          />
        ))}
      </div>
    </section>
  );
}

function OtherWorks({ current }: { current: string }) {
  const others = projects.filter((p) => p.slug !== current);
  return (
    <section aria-label="Other Works" className="bg-paper pb-20 md:pb-28">
      <div className="px-(--page-padding)">
        <div className="mb-6 flex items-baseline justify-between border-t border-ink/10 pt-6">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-ink">Other Works</h2>
          <Link to="/work" className="text-xs font-medium uppercase tracking-[0.2em] text-ink/60 transition-colors hover:text-ink">
            View All
          </Link>
        </div>
      </div>
      <div className="flex gap-3 overflow-x-auto px-(--page-padding) pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {others.map((p) => (
          <Link key={p.slug} to="/work/$slug" params={{ slug: p.slug }} className="group w-[145px] shrink-0 sm:w-[170px] lg:w-[190px]">
            <div className="aspect-[5/7] overflow-hidden bg-muted">
              <img
                src={p.thumb}
                alt={p.title}
                loading="lazy"
                width={2058}
                height={2880}
                className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
              />
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-2 text-xs">
              <span className="truncate font-medium text-ink">{p.title}</span>
              <span className="shrink-0 text-ink/50">{p.year}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProjectPage() {
  const { project } = Route.useLoaderData();
  return (
    <div className="bg-paper">
      {project.video ? (
        <VideoPlayer key={project.slug} src={project.video} title={project.title} />
      ) : (
        <section className="relative h-svh w-full overflow-hidden bg-ink">
          <motion.img
            key={project.slug}
            src={project.heroImage ?? project.thumb}
            alt={project.title}
            fetchPriority="high"
            initial={{ scale: 1.06, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/10" />
        </section>
      )}
      <section className="px-(--page-padding) py-16 md:py-24">
        <Reveal className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.03em]">{project.title}</h1>
          <div className="grid grid-cols-2 gap-8 md:flex md:gap-0">
            <div className="space-y-6 md:border-l md:border-ink/10 md:px-10">
              {project.credits
                .filter((c) => c.label !== "Roles")
                .map((c) => (
                  <div key={c.label}>
                    <h6 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gray">{c.label}</h6>
                    <p className="mt-1.5 text-sm font-medium">{c.values.join(", ")}</p>
                  </div>
                ))}
            </div>
            {project.credits
              .filter((c) => c.label === "Roles")
              .map((c) => (
                <div key={c.label} className="md:border-l md:border-ink/10 md:pl-10">
                  <h6 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gray">{c.label}</h6>
                  <ul className="mt-1.5 space-y-1 text-sm font-medium">
                    {c.values.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </Reveal>
      </section>
      <Stills key={project.slug} project={project} />
      <OtherWorks current={project.slug} />
    </div>
  );
}
