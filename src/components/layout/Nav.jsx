import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "../../data/portfolio";

export default function Nav({ active }) {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className="sticky top-0 z-40 border-b border-line backdrop-blur-md"
      style={{ background: "rgba(6,6,15,0.82)" }}
    >
      <div className="flex items-center justify-between px-6 md:px-10 h-[68px]">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("hero");
          }}
          className="font-display font-extrabold text-xl tracking-wide text-textHi"
        >
          {PROFILE.navBrand.split(".")[0]}.<span className="text-violet">{PROFILE.navBrand.split(".")[1]}</span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              aria-current={active === l.id ? "true" : undefined}
              className={`bg-transparent border-b-2 font-mono text-xs tracking-[2px] uppercase pb-1 transition-colors duration-200 ${
                active === l.id ? "text-aqua border-aqua" : "text-textLo border-transparent"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full bg-aqua"
            style={{ boxShadow: "0 0 8px #45e0d0" }}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] tracking-[2px] text-textLo">{PROFILE.status}</span>
        </div>

        <button
          className="md:hidden bg-transparent border-none text-textHi"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden flex flex-col px-6 pb-4 gap-4 border-t border-line"
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className={`bg-transparent border-none text-left font-mono text-sm tracking-[2px] uppercase pt-2.5 ${
                active === l.id ? "text-aqua" : "text-textLo"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
