import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import {
  contact,
  documents,
  filters,
  markets,
  products,
  quoteCategories,
  reasons,
  steps,
  verticals,
} from "./data";

const legacySections = {
  "about-us": "about",
  products: "products",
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

const fieldClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-navy focus:ring-2 focus:ring-navy/10";
const labelClass = "mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-mist";

export default function Site() {
  const { pathname } = useLocation();
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    const id = legacySections[pathname.split("/")[1]];
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [pathname]);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const requestQuote = (category) => {
    setForm((prev) => ({ ...prev, category }));
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  };

  const sendInquiry = (event) => {
    event.preventDefault();
    const subject = `RFQ from ${form.company} - ${form.category}`;
    const body = `Hello Medhanya Enterprises,\n\nName: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nCategory: ${form.category}\n\nRequirement Details:\n${form.message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const visible = products.filter((product) => filter === "all" || product.category === filter);

  return (
    <>
      <Header />
      <main>
        <section id="home" className="hero-light text-ink">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-20">
            <div className="lg:col-span-6">
              <p className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-sky-700 shadow-sm">
                Delhi · International indenting
              </p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.3rem]">
                Ingredient supply for manufacturers who need the grade, the documents, and the shipment.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-mist">
                Medhanya Enterprises indents and trades bulk drugs, APIs, pharmaceutical excipients, food additives, and sweeteners for buyers in India and overseas markets.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#products" className="rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-5 py-3 text-sm font-bold text-ink">
                  View product range
                </a>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-sky-200 bg-white px-5 py-3 text-sm font-bold text-navy"
                >
                  WhatsApp {contact.phone}
                </a>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-sky-100 pt-6">
                <div>
                  <p className="text-2xl font-extrabold text-amber-600">8</p>
                  <p className="mt-1 text-xs leading-5 text-mist">Product categories</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-sky-600">FOB / CIF</p>
                  <p className="mt-1 text-xs leading-5 text-mist">Quote terms</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-emerald-600">COA</p>
                  <p className="mt-1 text-xs leading-5 text-mist">With specifications</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[1.6rem]">
                <img
                  src="/images/hero-port.jpg"
                  alt="Container port representing international ingredient shipments"
                  className="h-[280px] w-full object-cover sm:h-[420px]"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <img src="/images/lab-scientist.jpg" alt="Laboratory scientist preparing a sample" className="h-36 w-full rounded-2xl object-cover sm:h-44" />
                <img src="/images/warehouse.jpg" alt="Warehouse aisle with packaged goods" className="h-36 w-full rounded-2xl object-cover sm:h-44" />
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-sky-100 bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-4 py-5 text-sm font-semibold text-navy sm:px-6">
            <span className="text-xs uppercase tracking-[0.18em] text-mist">Documents on request</span>
            {documents.map((item) => (
              <span key={item} className="rounded-full bg-sky-50 px-3 py-1 text-sky-800">{item}</span>
            ))}
          </div>
        </section>

        <section className="section-tint py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">What we supply</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Eight product categories, one sourcing desk.</h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {verticals.map((item) => (
                <article key={item.title} className={`rounded-2xl border p-6 shadow-card ${item.tone}`}>
                  <h3 className="text-lg font-extrabold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Product portfolio</p>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Our product list</h2>
                <p className="mt-3 text-sm leading-6 text-mist">
                  Filter a category to see the full item list, then send the grade and quantity you need.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {filters.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={filter === id}
                    onClick={() => setFilter(id)}
                    className={`rounded-full px-4 py-2 text-sm font-bold ${
                      filter === id
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-sky-300"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {visible.map((product) => (
                <article key={product.title} className={`overflow-hidden rounded-3xl border border-slate-100 border-t-4 bg-white shadow-card ${product.accent}`}>
                  <div className="relative">
                    <img src={product.image} alt={product.alt} className="h-52 w-full object-cover" />
                    <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-extrabold text-white ${product.badgeClass}`}>
                      {product.badge}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-extrabold">{product.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-mist">{product.text}</p>
                    <ul className="mt-4 grid gap-1.5 text-sm text-slate-700 sm:grid-cols-2">
                      {product.points.map((point) => (
                        <li key={point}>• {point}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => requestQuote(product.quoteCategory)}
                      className={`mt-5 w-full rounded-xl py-2.5 text-sm font-bold ${product.buttonClass}`}
                    >
                      Request specs and price
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="section-tint py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">How an inquiry moves</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold sm:text-4xl">From specification to shipment, without a vague handoff.</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {steps.map(([number, title, text], index) => (
                <article
                  key={number}
                  className={`rounded-2xl border bg-white p-5 shadow-card ${
                    ["border-sky-100", "border-amber-100", "border-emerald-100", "border-indigo-100"][index]
                  }`}
                >
                  <p className={`text-2xl font-extrabold ${["text-sky-600", "text-amber-600", "text-emerald-600", "text-indigo-600"][index]}`}>{number}</p>
                  <h3 className="mt-4 text-base font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-mist">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <img
                src="/images/lab-flask.jpg"
                alt="Laboratory testing of an ingredient sample"
                className="h-[420px] w-full rounded-[1.6rem] object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">About Medhanya</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">A trading company built around quality, timing, and fair dealing.</h2>
              <p className="mt-5 text-base leading-7 text-mist">
                Medhanya Enterprises is an indenting and trading company for bulk drugs, chemicals, excipients, food additives, sweeteners, and APIs. The work is to connect manufacturers with suitable supply, keep the commercial terms clear, and stay responsible for safety, health, environment, and ethics.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-sky-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">Vision</p>
                  <p className="mt-2 text-sm leading-6">A positive impact on customers and the team.</p>
                </div>
                <div className="rounded-2xl bg-amber-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-700">Mission</p>
                  <p className="mt-2 text-sm leading-6">Help every customer leave with a dependable experience.</p>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Goal</p>
                  <p className="mt-2 text-sm leading-6">Be open, honest, and fair in every transaction.</p>
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {reasons.map(([title, text]) => (
                  <article key={title}>
                    <h3 className="font-extrabold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-mist">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-tint py-14">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Markets</p>
              <h2 className="mt-3 text-3xl font-extrabold">Supply conversations across India and export markets.</h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {markets.map((market) => (
                  <span key={market} className="rounded-full border border-sky-100 bg-white px-4 py-2 text-sm font-bold text-navy">
                    {market}
                  </span>
                ))}
              </div>
            </div>
            <img src="/images/containers.jpg" alt="Stacked shipping containers at a freight yard" className="h-64 w-full rounded-[1.6rem] object-cover" />
          </div>
        </section>

        <section id="quote" className="bg-gradient-to-br from-sky-50 via-white to-amber-50 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div id="contact" className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Contact</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Send the product, grade, quantity, and port.</h2>
              <p className="mt-4 text-sm leading-6 text-mist">
                The inquiry opens an email with your details filled in. You can also call or write directly.
              </p>
              <div className="mt-8 space-y-4 text-sm">
                <p className="rounded-2xl border border-sky-100 bg-white p-4">
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-sky-700">Mobile / WhatsApp</span>
                  <a href={contact.phoneHref} className="text-lg font-bold">{contact.phone}</a>
                </p>
                <p className="rounded-2xl border border-amber-100 bg-white p-4">
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-amber-700">Office</span>
                  <a href={contact.officePhoneHref} className="font-bold">{contact.officePhone}</a>
                </p>
                <p className="rounded-2xl border border-emerald-100 bg-white p-4">
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Email</span>
                  <a href={`mailto:${contact.email}`} className="font-bold">{contact.email}</a>
                  <br />
                  <a href={`mailto:${contact.officeEmail}`} className="font-bold">{contact.officeEmail}</a>
                </p>
                <p className="rounded-2xl border border-indigo-100 bg-white p-4">
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-indigo-700">Office address</span>
                  <span className="font-semibold leading-6">{contact.address}</span>
                </p>
              </div>
            </div>

            <form id="quote-form" onSubmit={sendInquiry} className="rounded-[1.6rem] border border-sky-100 bg-white p-6 text-ink shadow-card sm:p-8 lg:col-span-7">
              <h3 className="text-2xl font-extrabold">Quote and sample request</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="buyerName" className={labelClass}>Your name</label>
                  <input id="buyerName" name="name" required value={form.name} onChange={update} className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="buyerCompany" className={labelClass}>Company</label>
                  <input id="buyerCompany" name="company" required value={form.company} onChange={update} className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="buyerEmail" className={labelClass}>Business email</label>
                  <input id="buyerEmail" name="email" type="email" required value={form.email} onChange={update} className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="buyerCategory" className={labelClass}>Category</label>
                  <select id="buyerCategory" name="category" value={form.category} onChange={update} className={fieldClass}>
                    {quoteCategories.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="buyerMessage" className={labelClass}>Product, quantity, grade, and destination</label>
                <textarea id="buyerMessage" name="message" rows={4} required value={form.message} onChange={update} className={fieldClass} />
              </div>
              <button type="submit" className="mt-5 w-full rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 py-3.5 text-sm font-bold text-white">
                Send inquiry by email
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-sky-100 bg-white py-8 text-sm text-mist">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            <span className="font-extrabold text-ink">MEDHANYA ENTERPRISES</span>
            <span> · Delhi</span>
          </p>
          <p>Photography on this preview is illustrative. Product supply is confirmed against specification and documents.</p>
        </div>
      </footer>
    </>
  );
}
