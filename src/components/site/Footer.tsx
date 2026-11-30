import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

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
    <footer id="contact" className="bg-ink px-(--page-padding) pb-12 pt-20 text-paper md:pt-28">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col justify-between gap-8 pb-16 md:flex-row md:items-end md:pb-24">
          <h2 className="max-w-2xl text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.02em]">
            Films, Commercials and Creative Direction.
          </h2>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <a href="mailto:hello@premdusara.com" className={ctaCls}>
              hello@premdusara.com
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={ctaCls}>
              +91 7997993555
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 border-t border-paper/15 py-12 md:grid-cols-4 md:gap-12">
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
          <div className="col-span-2 space-y-10 md:col-span-1">
            <div>
              <h6 className={headCls}>Location</h6>
              <p className="text-sm text-gray-light">Mumbai, India</p>
              <p className="mt-1 text-sm text-gray-light">Available Worldwide</p>
            </div>
            <div>
              <h6 className={headCls}>Soundtrack</h6>
              <a
                href="https://music.apple.com/in/playlist/prems-mixtape/pl.u-76oNko6tv5N2rm1"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3"
              >
                <img
                  src="https://is1-ssl.mzstatic.com/image/thumb/gen/400x400AM.PDCXS11.webp?c1=FEFFFF&c2=92FBFF&c3=7FFFFF&c4=5C3C3C&signature=be9287e2a925fae8f927bac3d51abb44e881c9cb07667784353b2bf4f33bdc1f&t=UHJlbSdzIE1peHRhcGU%3D&tc=000000&vkey=1"
                  alt="Prem's Mixtape cover"
                  loading="lazy"
                  width={48}
                  height={48}
                  className="h-12 w-12 object-cover"
                />
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-paper group-hover:underline">Prem's Mixtape</span>
                  <span className="text-xs text-gray">Apple Music</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-paper/15 pt-8 text-xs text-gray sm:flex-row sm:items-center">
          <p>© 2026 PREM DUSARA. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="self-start transition-colors hover:text-paper sm:self-auto"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
