import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks } from "./data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-gradient-to-r from-blue-900 via-sky-600 to-emerald-600 px-4 py-2 text-center text-xs font-semibold tracking-wide text-white sm:text-sm">
        COA • MSDS • GMP • ISO • KOSHER • HALAL • DMF SUPPORT &nbsp;|&nbsp; Global Indenting & Supply Partner
      </div>

      <div className="border-b border-slate-300 bg-white shadow-sm">
        <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-3 px-4 py-2 sm:px-5">
          <a href="#home" onClick={close} className="shrink-0" aria-label="Medhanya Enterprises home">
            <img
              src="/images/v2/logo.png"
              alt="Medhanya Enterprises - Unified we Succeed"
              className="h-14 w-auto sm:h-16"
            />
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map(({ label, href }) => (
              <a key={href} href={href} className="px-3 py-2 text-sm font-bold text-slate-800 hover:text-sky-600">
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-2 rounded-full bg-gradient-to-br from-blue-700 to-sky-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-sky-600/30"
            >
              Request Quote
            </a>
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="rounded-full p-2 text-slate-800 hover:bg-slate-100 lg:hidden"
          >
            {open ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <nav id="mobile-menu" className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
            {navLinks.map(({ label, href }) => (
              <a key={href} href={href} onClick={close} className="block py-2.5 text-sm font-bold text-slate-800">
                {label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={close}
              className="mt-2 inline-flex rounded-full bg-gradient-to-br from-blue-700 to-sky-600 px-5 py-2.5 text-sm font-bold text-white"
            >
              Request Quote
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
