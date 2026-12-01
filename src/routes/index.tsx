import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Reveal } from "../components/site/Reveal";

const ASSET = "https://premdusara-website.vercel.app/_astro";

const heroSlides = [
  { slug: "tarang", title: "Tarang", year: "2026", src: `${ASSET}/Tarang.D13k5Vbx_2tYzJ3.webp` },
  { slug: "aakar", title: "Aakar", year: "2026", src: `${ASSET}/Aakar.Bh945G4k_f5G89.webp` },
  { slug: "eddie", title: "Eddie", year: "2025", src: `${ASSET}/Eddie.BcF6hvm-_Z2itPcF.webp` },
  { slug: "qalamkari", title: "Qalamkari", year: "2025", src: `${ASSET}/Qalamkari.BtmS4KW1_Z2pIDMl.webp` },
  {
    slug: "la-morte-immortelle",
    title: "La Morte Immortelle",
    year: "2024",
    src: `${ASSET}/La%20Morte%20Immortelle%20-%202.D056Zek4_Z1XEEEf.webp`,
  },
];
const SHOWREEL_VIDEO = `${ASSET}/Selected%20Work.DHnbx3JN.mp4`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prem Dusara — Filmmaker, Mumbai" },
      {
        name: "description",
        content: "Mumbai-based filmmaker working across fiction, documentaries, commercials and editorials.",
      },
      { property: "og:title", content: "Prem Dusara — Filmmaker, Mumbai" },
      { property: "og:description", content: "Films, commercials and creative direction by Prem Dusara." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: `${ASSET}/Tarang.D13k5Vbx_2tYzJ3.webp` },
      { name: "twitter:image", content: `${ASSET}/Tarang.D13k5Vbx_2tYzJ3.webp` },
    ],
  }),
  component: Index,
});

function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setActive((i) => (i + 1) % heroSlides.length), 4500);
    return () => clearInterval(id);
  }, [playing]);

  const select = (i: number) => {
    setActive(i);
    setPlaying(false);
  };

  return (
    <section ref={ref} className="relative h-svh w-full overflow-hidden bg-ink">
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute -top-[10%] left-0 h-[120%] w-full">
        <AnimatePresence initial={false}>
          <motion.img
            key={active}
            src={heroSlides[active]?.src}
            alt=""
            aria-hidden="true"
            fetchPriority={active === 0 ? "high" : "auto"}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 z-[1] bg-linear-to-b from-ink/30 via-transparent to-ink/50" />
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 flex h-full w-full items-end px-(--page-padding) pb-14 pt-(--header-total-height) md:pb-20"
      >
        <ul className="flex w-full flex-col gap-3 sm:w-[90%] sm:gap-2">
          {heroSlides.map((s, i) => (
            <li key={s.slug} className="w-full leading-[0.95] sm:leading-[0.9]">
              <Link
                to="/work/$slug"
                params={{ slug: s.slug }}
                onMouseEnter={() => select(i)}
                onFocus={() => select(i)}
                className={`block w-full transition-colors duration-300 ${i === active ? "text-paper" : "text-gray hover:text-paper"}`}
              >
                <span className="text-[clamp(2rem,8.5vw,3.25rem)] font-medium tracking-[-0.02em] sm:text-[clamp(3.25rem,5.8vw,6rem)]">
                  {s.title}
                  <sup className="ml-[0.12em] align-super text-[0.2em] font-normal leading-none tracking-normal">{s.year}</sup>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
      <div className="absolute bottom-8 right-(--page-padding) z-10 flex items-center gap-4 text-paper">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          className="opacity-60 transition-opacity hover:opacity-100"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
        <a href="#featured" aria-label="Scroll to featured content" className="animate-bounce-subtle transition-opacity hover:opacity-70">
          <ArrowDown className="h-5 w-5" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}

function Showreel() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="featured" className="flex min-h-[65svh] w-full items-center justify-center bg-paper px-(--page-padding) py-20 sm:h-screen sm:py-12">
      <Reveal>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Play 2026 Showreel"
          className="group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <img
            src={`${ASSET}/Showreel_Placeholder.BwDAtRRH_XtNVY.webp`}
            alt="2026 Showreel — Prem Dusara — Image in Motion"
            loading="lazy"
            width={1440}
            height={1080}
            className="block max-h-[48vh] w-auto max-w-full rounded-xl object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/20 transition-colors duration-300 group-hover:bg-ink/30">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink/60 text-paper backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
              <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
            </span>
          </span>
        </button>
      </Reveal>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="2026 Showreel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-(--page-padding)"
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close showreel"
              className="absolute right-(--page-padding) top-6 text-paper transition-opacity hover:opacity-70"
            >
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>
            <video
              src={SHOWREEL_VIDEO}
              autoPlay
              controls
              playsInline
              onClick={(e) => e.stopPropagation()}
              className="max-h-full w-full max-w-6xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function MediaBanner({ id, to, title, children }: { id: string; to: "/work" | "/gallery"; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <section id={id} className="flex w-full items-center justify-center bg-paper py-16 sm:h-screen sm:py-0">
      <div ref={ref} className="group/media relative w-full overflow-hidden">
        <motion.div style={{ y, scale: 1.12 }} className="w-full">
          {children}
        </motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink/50 transition-colors duration-500 group-hover/media:bg-ink/40" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <Link to={to} className="group pointer-events-auto flex flex-col items-center px-4 py-2 text-center text-paper">
            <h2 className="text-[clamp(1.5rem,3vw,2.75rem)] font-semibold capitalize tracking-[-0.02em]">{title}</h2>
            <span className="mt-2 text-xs font-semibold uppercase text-paper/55 transition-colors duration-300 group-hover:text-paper group-hover:underline">
              explore
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function SelectedWorkVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) void v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={SHOWREEL_VIDEO} muted loop playsInline preload="metadata" aria-hidden="true" className="block h-auto w-full" />;
}

function About() {
  return (
    <section id="about" className="flex min-h-screen w-full items-center bg-paper px-(--page-padding) py-16 text-ink sm:py-24">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="flex justify-center lg:col-span-5 lg:justify-start">
          <img
            src={`${ASSET}/About%20Prem.B5e5PsPJ_ZfFCgM.webp`}
            alt="Portrait of Prem Dusara holding a camera"
            loading="lazy"
            width={1080}
            height={1080}
            className="h-auto w-full max-w-[260px] object-contain sm:max-w-[360px]"
          />
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-gray">About</p>
          <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em]">
            I'm Prem Dusara, a Mumbai-based filmmaker working across fiction, documentaries, commercials, and editorials.
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/70 md:text-base">
            I'm interested in all things visual, from films and photography to music, art and design. I approach filmmaking as an
            interconnected process, from developing an idea, shaping &amp; bringing it to life on screen.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-ink/10 pt-8 sm:grid-cols-3">
            <div>
              <h3 className="text-xs font-medium uppercase tracking-widest text-gray">Focus</h3>
              <p className="mt-2 text-sm font-medium">Creative Direction</p>
            </div>
            <div>
              <h3 className="text-xs font-medium uppercase tracking-widest text-gray">Disciplines</h3>
              <ul className="mt-2 space-y-1 text-sm font-medium">
                <li>Cinematography</li>
                <li>Editing</li>
                <li>Visual Design</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-medium uppercase tracking-widest text-gray">Formats</h3>
              <ul className="mt-2 space-y-1 text-sm font-medium">
                <li>Films</li>
                <li>Campaigns</li>
                <li>Editorials</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="get-in-touch" className="flex min-h-screen w-full flex-col items-center justify-center bg-paper px-(--page-padding) py-16 text-ink sm:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="mb-10 text-center sm:mb-12 md:mb-16">
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.02em]">Get in Touch</h2>
          <p className="mt-4 text-sm text-ink/60 md:text-base">Schedule a call to discuss films, commercials, or creative direction.</p>
        </Reveal>
        <div className="min-h-[600px] w-full overflow-hidden rounded-xl">
          <iframe
            title="Book a 30 minute call with Prem Dusara"
            src="https://cal.com/premdusara/30min?embed=true&layout=month_view&theme=light"
            loading="lazy"
            className="h-[700px] w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Showreel />
      <MediaBanner id="selected-work" to="/work" title="Selected Work">
        <SelectedWorkVideo />
      </MediaBanner>
      <About />
      <MediaBanner id="gallery" to="/gallery" title="Gallery">
        <img src={`${ASSET}/Gallery.CeZpjbH4_Zmd6BD.webp`} alt="Gallery" loading="lazy" width={1920} height={960} className="block h-auto w-full" />
      </MediaBanner>
      <Contact />
    </>
  );
}
