import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { posts } from "../data/blogs";
import { Reveal } from "../components/site/Reveal";

export const Route = createFileRoute("/blogs/")({
  head: () => ({
    meta: [
      { title: "Blog — Prem Dusara" },
      { name: "description", content: "Notes on cinema, light and filmmaking by Prem Dusara." },
      { property: "og:title", content: "Blog — Prem Dusara" },
      { property: "og:description", content: "Notes on cinema, light and filmmaking by Prem Dusara." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogsPage,
});

function BlogsPage() {
  return (
    <div className="min-h-screen bg-paper px-(--page-padding) pb-24 pt-[calc(var(--header-total-height)+3rem)] text-ink">
      <h1 className="pb-8 text-[clamp(2.5rem,5vw,4rem)] font-medium leading-none tracking-[-0.02em]">Blog</h1>
      <ul className="border-t border-ink">
        {posts.map((p, i) => (
          <li key={p.slug} className="border-b border-ink/10 last:border-b-0">
            <Reveal delay={i * 0.05}>
              <Link
                to="/blogs/$slug"
                params={{ slug: p.slug }}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 py-10 md:grid-cols-[260px_minmax(0,1fr)_auto] md:py-12"
              >
                <span className="col-span-2 text-[11px] font-medium tracking-[0.12em] text-ink/70 md:col-span-1">{p.date}</span>
                <span className="min-w-0 text-[clamp(1.5rem,2.2vw,2rem)] leading-tight tracking-[-0.01em] transition-opacity group-hover:opacity-60">
                  {p.title}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
