import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { contact, navLinks } from "./data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sky-100 bg-white/90 backdrop-blur">
      <div className="bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">
        Global indenting partner · COA, MSDS and specifications · India, Russia, Americas, Europe & Asia
      </div>

      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="flex items-center gap-3" onClick={close}>
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-blue-800 via-sky-500 to-amber-400 text-sm font-extrabold text-white">
            ME
          </span>
          <span>
            <span className="block text-[15px] font-extrabold tracking-[0.12em] text-ink">MEDHANYA</span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600">Enterprises</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-700 lg:flex">
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} className="hover:text-sky-600">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#quote"
            className="rounded-full bg-gradient-to-r from-blue-700 via-sky-500 to-teal-500 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-sky-500/20"
          >
            Request a quote
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="rounded-full p-2 text-ink hover:bg-sky-50 lg:hidden"
          >
            {open ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="border-t border-sky-100 bg-white px-4 py-3 lg:hidden">
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} onClick={close} className="block py-2.5 text-sm font-semibold text-slate-700">
              {label}
            </a>
          ))}
          <a href={contact.phoneHref} className="mt-1 block py-2 text-sm font-bold text-sky-700">
            {contact.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
