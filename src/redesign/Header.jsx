import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks } from "./data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <div className="bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 text-white text-xs sm:text-sm py-2 px-4 text-center font-medium">
        Global Indenting & Supply Partner • COA, MSDS, GMP & ISO Compliant • Serving Russia, Americas, Europe & Asia
      </div>

      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200/70 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3 group" onClick={close}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-900 via-sky-500 to-amber-500 p-0.5 shadow-md group-hover:scale-105 transition">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <span className="font-extrabold text-xl bg-gradient-to-r from-blue-900 via-cyan-600 to-amber-500 bg-clip-text text-transparent">ME</span>
              </div>
            </div>
            <div>
              <span className="block text-lg sm:text-xl font-extrabold tracking-tight text-blue-950 leading-none">MEDHANYA</span>
              <span className="block text-[11px] font-bold tracking-[0.2em] text-amber-600 uppercase mt-0.5">Enterprises</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-semibold text-slate-700">
            {navLinks.map(({ label, href }) => (
              <a key={href} href={href} className="hover:text-sky-600 transition whitespace-nowrap">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#quote" className="px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-blue-700 via-sky-500 to-teal-500 hover:from-blue-800 hover:to-teal-600 shadow-lg shadow-sky-500/25 transition whitespace-nowrap">
              Request Quote
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {open ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" className="lg:hidden bg-white border-t border-slate-200 px-4 pt-2 pb-4 space-y-1 text-sm font-semibold">
            {navLinks.map(({ label, href }) => (
              <a key={href} href={href} onClick={close} className="block py-2 text-slate-700">
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
