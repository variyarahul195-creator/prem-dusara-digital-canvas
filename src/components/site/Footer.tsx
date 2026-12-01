import { Link } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Music2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP =
  "https://wa.me/917997993555?text=hey%20prem!%20came%20across%20your%20work%20and%20wanted%20to%20get%20in%20touch%20regarding%20a%20potential%20project.%20would%20love%20to%20connect%20and%20discuss%20this%20further.";

const social = [
  { label: "Instagram", href: "https://www.instagram.com/prem.mov/" },
  { label: "Youtube", href: "https://www.youtube.com/@premdusara" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/premdusara/" },
  { label: "X", href: "https://x.com/prem_mov" },
  { label: "Substack", href: "https://open.substack.com/pub/premdusara" },
  { label: "Letterboxd", href: "https://boxd.it/4wY0B" },
];

const linkCls = "text-sm text-gray-light transition-colors hover:text-paper";
const headCls = "mb-4 text-xs font-medium uppercase tracking-[0.2em] text-gray";
const ctaCls =
  "inline-flex items-center gap-2 border-b border-paper/30 pb-1.5 text-base font-medium text-paper transition-colors hover:border-paper md:text-lg";

export function Footer() {
  return (
    <footer id="contact" className="bg-ink px-(--page-padding) pb-12 pt-20 text-center text-paper md:pt-28">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col items-center gap-8 pb-16 md:pb-24">
          <h2 className="max-w-2xl text-3xl font-medium leading-[1.1] md:text-5xl">
            Films, Commercials and Creative Direction.
          </h2>
          <div className="flex flex-col items-center gap-3">
            <a href="mailto:hello@premdusara.com" className={ctaCls}>
              hello@premdusara.com
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={ctaCls}>
              +91 7997993555
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 border-t border-paper/15 py-12 md:gap-12 xl:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-block text-3xl font-semibold leading-none tracking-tight transition-opacity hover:opacity-70">
              <span className="block">PREM</span>
              <span className="block">DUSARA</span>
            </Link>
          </div>
          <div>
            <h6 className={headCls}>Index</h6>
            <ul className="space-y-2.5">
              <li><Link to="/" className={linkCls}>Home</Link></li>
              <li><Link to="/work" className={linkCls}>Work</Link></li>
              <li><Link to="/gallery" className={linkCls}>Gallery</Link></li>
              <li><Link to="/blogs" className={linkCls}>Blogs</Link></li>
              <li><Link to="/" hash="about" className={linkCls}>About</Link></li>
              <li><Link to="/" hash="get-in-touch" className={linkCls}>Contact</Link></li>
            </ul>
          </div>
          <div>
            <h6 className={headCls}>Connect</h6>
            <ul className="space-y-2.5">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-1 ${linkCls}`}>
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 space-y-10 xl:col-span-1">
            <div>
              <h6 className={headCls}>Location</h6>
              <p className="text-sm text-gray-light">Mumbai, India</p>
              <p className="mt-1 text-sm text-gray-light">Available Worldwide</p>
            </div>
            <div className="flex flex-col items-center">
              <h6 className={`${headCls} inline-flex items-center gap-2`}><Music2 className="size-3.5" aria-hidden="true" />Soundtrack</h6>
              <Button asChild variant="ghost" className="group h-auto w-full max-w-72 justify-center gap-4 rounded-none border-y border-paper/20 px-0 py-5 text-left text-paper hover:bg-transparent hover:text-paper">
                <a
                href="https://music.apple.com/in/playlist/prems-mixtape/pl.u-76oNko6tv5N2rm1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Listen to Prem's Mixtape on Apple Music (opens in a new tab)"
              >
                <img
                  src="https://is1-ssl.mzstatic.com/image/thumb/gen/400x400AM.PDCXS11.webp?c1=FEFFFF&c2=92FBFF&c3=7FFFFF&c4=5C3C3C&signature=be9287e2a925fae8f927bac3d51abb44e881c9cb07667784353b2bf4f33bdc1f&t=UHJlbSdzIE1peHRhcGU%3D&tc=000000&vkey=1"
                  alt="Prem's Mixtape cover"
                  loading="lazy"
                  width={64}
                  height={64}
                  className="size-16 shrink-0 object-cover"
                />
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-paper group-hover:underline">Prem's Mixtape</span>
                  <span className="mt-1 text-xs text-gray-light">Apple Music</span>
                </span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-paper/40 transition-colors group-hover:border-paper group-hover:bg-paper group-hover:text-ink"><Play className="size-3.5 fill-current" aria-hidden="true" /></span>
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 border-t border-paper/15 pt-8 text-xs text-gray-light">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
            className="h-11 gap-3 rounded-none border-paper/40 bg-transparent px-5 text-paper shadow-none hover:border-paper hover:bg-paper hover:text-ink"
          >
            Back to top <ArrowUp className="size-4" aria-hidden="true" />
          </Button>
          <p>© 2026 PREM DUSARA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
