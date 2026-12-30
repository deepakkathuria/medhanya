import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import {
  catalog,
  contact,
  heroImages,
  pillars,
  quoteCategories,
  verticalFilters,
  verticals,
} from "./data";

const legacySections = {
  "about-us": "about",
  products: "catalog",
  vision: "about",
  "contact-us": "contact",
};

const emptyForm = {
  name: "",
  company: "",
  email: "",
  category: quoteCategories[0],
  message: "",
};

export default function Site() {
  const { pathname } = useLocation();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    const id = legacySections[pathname.split("/")[1]];
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [pathname]);

  const visibleVerticals = verticals.filter((item) => filter === "all" || item.id === filter);

  const visibleCatalog = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return catalog;
    return catalog.filter((row) =>
      `${row.category} ${row.product} ${row.grades}`.toLowerCase().includes(needle)
    );
  }, [query]);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const sendInquiry = (event) => {
    event.preventDefault();
    const subject = `RFQ from ${form.company} - ${form.category}`;
    const body = `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nCategory: ${form.category}\n\nDetails:\n${form.message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <Header />
      <main>
        <section id="home" className="hero-v2 px-5 py-16 text-white">
          <div className="mx-auto grid max-w-[1220px] items-center gap-9 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="mb-4 inline-block rounded-full border border-amber-400 bg-amber-500/20 px-3.5 py-1.5 text-xs font-bold text-amber-200">
                UNIFIED WE SUCCEED • NEW DELHI, INDIA
              </span>
              <h1 className="mb-4 text-3xl font-extrabold leading-tight sm:text-[40px]">
                Global Sourcing Partner for{" "}
                <span className="text-sky-400">Food Additives, Sweeteners, Excipients & APIs</span>
              </h1>
              <p className="mb-6 text-base text-slate-300">
                Medhanya Enterprises connects global pharmaceutical, food, beverage, and nutraceutical manufacturers with audited, high-purity ingredients in{" "}
                <strong className="text-white">IP, BP, USP, EP & FCC</strong> grades.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <a href="#catalog" className="rounded-full bg-gradient-to-br from-amber-500 to-amber-600 px-6 py-3 text-sm font-bold text-white">
                  Explore Full Product List
                </a>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white"
                >
                  WhatsApp: {contact.phone}
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              {heroImages.map((image) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  className="h-[155px] w-full rounded-2xl border-2 border-white/20 object-cover shadow-xl"
                />
              ))}
            </div>
          </div>
        </section>

        <section id="verticals" className="mx-auto max-w-[1220px] px-5 py-16">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="mb-2.5 text-3xl font-extrabold text-slate-900">Our Specialized Product Verticals</h2>
            <p className="text-base text-slate-600">
              Supplied directly from GMP & ISO certified manufacturers with complete regulatory documentation.
            </p>
          </div>

          <div className="mb-8 flex flex-wrap justify-center gap-2.5">
            {verticalFilters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={`rounded-full px-4 py-2 text-sm font-bold ${
                  filter === id
                    ? "border border-sky-600 bg-sky-600 text-white"
                    : "border border-slate-300 bg-white text-slate-800 hover:border-sky-600 hover:bg-sky-600 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleVerticals.map((item) => (
              <article key={item.title} className="flex flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white/95 shadow-lg">
                <img src={item.image} alt={item.alt} className="h-[185px] w-full object-cover" />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="mb-2.5 text-xl font-extrabold text-slate-900">{item.title}</h3>
                    <p className="mb-3.5 text-sm text-slate-700">{item.text}</p>
                  </div>
                  <span className="inline-block w-fit rounded-lg bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700">
                    {item.grades}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="catalog" className="mx-auto max-w-[1220px] px-5 py-16">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="mb-2.5 text-3xl font-extrabold text-slate-900">Searchable Master Product Directory</h2>
            <p className="text-base text-slate-600">Type any product name, category, or pharmacopoeia grade below to filter instantly.</p>
          </div>
          <label htmlFor="product-search" className="sr-only">Search products</label>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search e.g. Sucralose, MCC, Citric Acid, Vitamin C, Azithromycin..."
            className="mx-auto mb-6 block w-full max-w-xl rounded-full border-2 border-sky-600 bg-white px-5 py-3 text-[15px] outline-none"
          />
          <p className="mb-3 text-center text-sm font-semibold text-slate-600">
            {visibleCatalog.length} {visibleCatalog.length === 1 ? "product" : "products"} shown
          </p>
          <div className="overflow-x-auto rounded-2xl shadow-lg">
            <table className="w-full border-collapse bg-white">
              <thead>
                <tr>
                  <th className="bg-slate-900 px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wide text-white">Category</th>
                  <th className="bg-slate-900 px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wide text-white">Product Name</th>
                  <th className="bg-slate-900 px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wide text-white">Available Grades</th>
                </tr>
              </thead>
              <tbody>
                {visibleCatalog.map((row) => (
                  <tr key={`${row.category}-${row.product}`} className="hover:bg-sky-50">
                    <td className="border-b border-slate-200 px-4 py-3 text-sm font-bold text-slate-800">{row.category}</td>
                    <td className="border-b border-slate-200 px-4 py-3 text-sm text-slate-700">{row.product}</td>
                    <td className="border-b border-slate-200 px-4 py-3 text-sm text-slate-700">{row.grades}</td>
                  </tr>
                ))}
                {visibleCatalog.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-4 py-8 text-center text-sm text-slate-600">
                      No product matches that search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-[1220px] px-5 py-16">
          <div className="grid items-center gap-9 rounded-3xl bg-white p-6 shadow-xl sm:p-9 lg:grid-cols-[1fr_1.1fr]">
            <div className="text-center">
              <img
                src="/images/v2/logo-full.png"
                alt="Medhanya Enterprises brand emblem"
                className="mx-auto mb-3.5 block max-w-[260px] rounded-2xl border border-slate-200 bg-white p-2.5"
              />
              <img
                src="/images/v2/about-qa.jpg"
                alt="Audited Quality and Global Reach"
                className="w-full rounded-[18px]"
              />
            </div>
            <div>
              <h2 className="mb-3 text-[28px] font-extrabold text-slate-900">About Medhanya Enterprises</h2>
              <p className="text-[15px] text-slate-700">
                <strong>Medhanya Enterprises</strong> is a specialized global trading and indenting enterprise dealing in Bulk Drugs (APIs), Specialty Chemicals, Pharmaceutical Excipients (IP/BP/USP/EP), Food Additives (FCC), Vitamins, and High-Intensity Sweeteners. Driven by ethical governance, technical diligence, and responsive after-sales support, we deliver cost-competitive FOB/CIF shipments worldwide.
              </p>
              <div className="mt-5 grid gap-3.5 md:grid-cols-3">
                {pillars.map((pillar) => (
                  <article key={pillar.title} className={`rounded-[10px] border-l-4 bg-slate-50 p-3.5 ${pillar.color}`}>
                    <h3 className="mb-1 text-sm font-bold text-slate-900">{pillar.title}</h3>
                    <p className="text-xs text-slate-600">{pillar.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1220px] px-5 py-16">
          <div className="grid gap-8 rounded-3xl bg-gradient-to-br from-slate-900 to-blue-900 p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h2 className="mb-3 text-3xl font-extrabold">Request Specifications or Pricing</h2>
              <p className="mb-4 text-[15px] text-slate-200">
                Share your product requirement, pharmacopoeia/food grade, quantity, and destination port. Our team responds within 24 hours.
              </p>
              <p className="my-3 text-[15px] text-slate-200"><strong>Website:</strong> {contact.websiteLabel}</p>
              <p className="my-3 text-[15px] text-slate-200">
                <strong>Email:</strong>{" "}
                <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a>
                {" · "}
                <a href={`mailto:${contact.officeEmail}`} className="underline">{contact.officeEmail}</a>
              </p>
              <p className="my-3 text-[15px] text-slate-200">
                <strong>Mobile / WhatsApp:</strong>{" "}
                <a href={contact.phoneHref}>{contact.phone}</a>
              </p>
              <p className="my-3 text-[15px] text-slate-200">
                <strong>Office:</strong>{" "}
                <a href={contact.officePhoneHref}>{contact.officePhone}</a>
              </p>
              <p className="my-3 text-[15px] text-slate-200"><strong>Headquarters:</strong> {contact.address}</p>
            </div>

            <form onSubmit={sendInquiry}>
              <label htmlFor="rName" className="sr-only">Your full name</label>
              <input id="rName" name="name" required value={form.name} onChange={update} placeholder="Your Full Name *" className="mb-3 w-full rounded-[10px] border-0 px-3.5 py-3 text-sm text-slate-900" />
              <label htmlFor="rComp" className="sr-only">Company name</label>
              <input id="rComp" name="company" required value={form.company} onChange={update} placeholder="Company Name *" className="mb-3 w-full rounded-[10px] border-0 px-3.5 py-3 text-sm text-slate-900" />
              <label htmlFor="rEmail" className="sr-only">Business email</label>
              <input id="rEmail" name="email" type="email" required value={form.email} onChange={update} placeholder="Business Email *" className="mb-3 w-full rounded-[10px] border-0 px-3.5 py-3 text-sm text-slate-900" />
              <label htmlFor="rCat" className="sr-only">Category</label>
              <select id="rCat" name="category" value={form.category} onChange={update} className="mb-3 w-full rounded-[10px] border-0 px-3.5 py-3 text-sm text-slate-900">
                {quoteCategories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
              <label htmlFor="rMsg" className="sr-only">Requirement details</label>
              <textarea id="rMsg" name="message" rows={3} required value={form.message} onChange={update} placeholder="Required Product, Grade (IP/BP/USP/EP/FCC), Quantity & Port *" className="mb-3 w-full rounded-[10px] border-0 px-3.5 py-3 text-sm text-slate-900" />
              <button type="submit" className="w-full rounded-[10px] bg-gradient-to-br from-amber-500 to-amber-600 py-3.5 text-[15px] font-extrabold text-white">
                Send Inquiry via Email
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="mt-10 bg-[#090d16] px-5 py-6 text-center text-sm text-slate-400">
        <strong className="text-white">MEDHANYA ENTERPRISES</strong> — Unified We Succeed &nbsp;|&nbsp; Web: {contact.websiteLabel} &nbsp;|&nbsp; Email: {contact.email} &nbsp;|&nbsp; Mob: {contact.phone}
      </footer>

      <a
        href={contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 rounded-full bg-emerald-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/40"
      >
        WhatsApp Us
      </a>
    </>
  );
}
