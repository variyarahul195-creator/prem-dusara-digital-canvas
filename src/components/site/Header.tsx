import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const nav = [
  { label: "work", to: "/work" as const },
  { label: "gallery", to: "/gallery" as const },
  { label: "Blogs", to: "/blogs" as const },
  { label: "About", to: "/" as const, hash: "about" },
  { label: "Contact", to: "/" as const, hash: "get-in-touch" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <header className={`${open ? "fixed" : "absolute"} inset-x-0 top-0 z-50 flex h-(--header-total-height) items-center justify-between gap-4 px-(--page-padding) pt-(--header-top-spacing) font-sans text-paper mix-blend-difference`}>
        <Link to="/" className="shrink-0 transition-opacity hover:opacity-70" aria-label="Prem Dusara home">
          <span className="block whitespace-nowrap text-lg font-bold uppercase tracking-tight sm:text-xl">
            Prem Dusara
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  {...(item.hash ? { hash: item.hash } : {})}
                  className="text-xs font-medium uppercase tracking-widest transition-opacity hover:opacity-70"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setOpen((o) => !o)}
          className="size-11 rounded-none p-1 text-inherit transition-opacity hover:bg-transparent hover:text-inherit hover:opacity-70 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-site-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          <span className="relative inline-block h-4 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 h-[1.5px] w-6 bg-current transition-all duration-300 ease-in-out ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-6 bg-current transition-all duration-300 ease-in-out ${open ? "bottom-1/2 translate-y-1/2 -rotate-45" : "bottom-0"}`}
            />
          </span>
        </Button>
      </header>
      <div
        id="mobile-site-nav"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-paper px-(--page-padding) pt-(--header-total-height) text-ink transition-transform duration-300 ease-in-out md:hidden ${open ? "translate-x-0" : "pointer-events-none translate-x-full"}`}
      >
        <nav aria-label="Mobile Primary">
          <ul className="space-y-4">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  {...(item.hash ? { hash: item.hash } : {})}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="block text-4xl font-bold capitalize leading-[1.05] transition-opacity hover:opacity-70 sm:text-5xl"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
