import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { posts } from "../data/blogs";
import { Reveal } from "../components/site/Reveal";

export const Route = createFileRoute("/blogs/$slug")({
  loader: ({ params }) => {
    const i = posts.findIndex((p) => p.slug === params.slug);
    const post = posts[i];
    if (!post) throw notFound();
    const next = posts[(i + 1) % posts.length]!;
    return { post, next: { slug: next.slug, title: next.title } };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.post;
    if (!p) return { meta: [{ title: "Post not found — Prem Dusara" }, { name: "robots", content: "noindex" }] };
    const desc = p.sections[0]?.paragraphs[0]?.slice(0, 155) ?? p.title;
    return {
      meta: [
        { title: `${p.title} — Prem Dusara` },
        { name: "description", content: desc },
        { property: "og:title", content: p.title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:image", content: p.cover },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: p.cover },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-paper text-center">
      <h1 className="text-3xl font-medium">Post not found</h1>
      <Link to="/blogs" className="text-xs font-medium uppercase tracking-widest underline">
        All posts
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-paper">
      <p>This post couldn't load.</p>
    </div>
  ),
  component: PostPage,
});

function PostPage() {
  const { post, next } = Route.useLoaderData();
  return (
    <article className="bg-paper text-ink">
      <header className="relative flex h-svh w-full items-end overflow-hidden bg-ink">
        <motion.img
          key={post.slug}
          src={post.cover}
          alt={post.title}
          fetchPriority="high"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/70 via-ink/10 to-transparent" />
        <div className="relative z-10 px-(--page-padding) pb-14 text-paper md:pb-20">
          <h1 className="max-w-5xl text-[clamp(2.5rem,7vw,6rem)] font-medium leading-[0.95] tracking-[-0.03em]">{post.title}</h1>
          <p className="mt-6 text-xs font-medium tracking-[0.2em] text-paper/75">{post.author}</p>
        </div>
      </header>

      {post.sections.map((s, i) => (
        <section key={i} className="grid grid-cols-1 border-b border-ink/10 lg:min-h-screen lg:grid-cols-2">
          <div className="flex items-center px-(--page-padding) py-16 lg:py-24">
            <Reveal className="max-w-xl">
              <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.02em]">{s.heading}</h2>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-ink/75">
                {s.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
          {s.image && (
            <div className="relative min-h-[70vh] overflow-hidden lg:min-h-0">
              <img src={s.image} alt={s.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          )}
        </section>
      ))}

      <nav aria-label="Post navigation" className="flex items-center justify-between gap-6 px-(--page-padding) py-12 text-xs font-medium uppercase tracking-[0.15em]">
        <Link to="/blogs" className="transition-opacity hover:opacity-60">
          ← All Posts
        </Link>
        <Link to="/blogs/$slug" params={{ slug: next.slug }} className="text-right transition-opacity hover:opacity-60">
          Next: {next.title} →
        </Link>
      </nav>
    </article>
  );
}
