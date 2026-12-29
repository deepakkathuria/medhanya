import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import {
  aboutImage,
  contact,
  filters,
  heroImages,
  products,
  quoteCategories,
  reasons,
} from "./data";

const legacySections = {
  "about-us": "about",
  products: "products",
  vision: "why-us",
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
  "w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none text-sm";
const labelClass = "block text-xs font-bold uppercase text-slate-500 mb-1";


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
        <section id="home" className="hero-mesh text-white relative overflow-hidden py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Unified We Succeed • Global Ingredient Sourcing
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
                  Connecting Global Manufacturers with{" "}
                  <span className="bg-gradient-to-r from-sky-300 via-emerald-300 to-amber-300 bg-clip-text text-transparent">
                    High-Purity Ingredients
                  </span>
                </h1>
                <p className="text-lg text-slate-200 max-w-2xl leading-relaxed">
                  Medhanya Enterprises specializes in international indenting and supply of{" "}
                  <strong className="text-white">
                    Food Additives, High-Intensity Sweeteners, Pharmaceutical Excipients, Bulk Drugs & Specialty Chemicals
                  </strong>{" "}
                  with audited quality and competitive CIF/FOB pricing.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <a href="#products" className="px-7 py-3.5 rounded-full font-bold text-slate-950 bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 hover:brightness-105 shadow-xl shadow-amber-500/20 transition">
                    Explore Product Range
                  </a>
                  <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 rounded-full font-bold text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md transition">
                    WhatsApp Us: {contact.phone}
                  </a>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-xl">
                  <div>
                    <p className="text-2xl sm:text-3xl font-extrabold text-amber-300">100%</p>
                    <p className="text-xs text-slate-300 mt-0.5">Audited GMP / ISO Sources</p>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-extrabold text-sky-300">4 Core</p>
                    <p className="text-xs text-slate-300 mt-0.5">Industrial Verticals</p>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-extrabold text-emerald-300">Global</p>
                    <p className="text-xs text-slate-300 mt-0.5">Door-to-Port Logistics</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    {heroImages.slice(0, 2).map((image) => (
                      <div key={image.alt} className={`rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 card-zoom ${image.className}`}>
                        <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4 pt-8">
                    {heroImages.slice(2).map((image) => (
                      <div key={image.alt} className={`rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 card-zoom ${image.className}`}>
                        <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="colorful-section-bg py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-extrabold uppercase tracking-wider">
                Curated Global Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4">
                Ingredients & Raw Materials We Supply
              </h2>
              <p className="text-slate-600 mt-3 text-base sm:text-lg">
                Sourced directly from top-tier audited manufacturers with complete regulatory documentation (COA, MSDS, Kosher, Halal, USP/BP/FCC).
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 mt-8">
                {filters.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={filter === id}
                    onClick={() => setFilter(id)}
                    className={`px-5 py-2.5 rounded-full text-sm font-bold transition ${
                      filter === id
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                        : "bg-white text-slate-700 hover:bg-amber-50 border border-slate-200"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {visible.map((product) => (
                <article key={product.title} className={`glass-card rounded-3xl overflow-hidden shadow-xl border-t-4 ${product.border} flex flex-col card-zoom`}>
                  <div className="h-56 overflow-hidden relative">
                    <img src={product.image} alt={product.alt} className="w-full h-full object-cover" />
                    <span className={`absolute top-4 left-4 px-3.5 py-1 rounded-full text-xs font-extrabold text-white shadow ${product.badgeClass}`}>
                      {product.badge}
                    </span>
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900">{product.title}</h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">{product.text}</p>
                      <ul className="mt-4 space-y-1.5 text-sm font-medium text-slate-700">
                        {product.points.map((parts) => (
                          <li key={parts.join("")}>
                            •{" "}
                            {parts.map((part, index) =>
                              index % 2 === 0 ? <strong key={part}>{part}</strong> : part
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => requestQuote(product.quoteCategory)}
                      className={`mt-6 inline-flex items-center justify-center w-full py-2.5 rounded-xl font-bold transition ${product.button}`}
                    >
                      {product.cta}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-sky-100">
                  <img src={aboutImage} alt="Quality Assurance and Global Sourcing" className="w-full h-[430px] object-cover" />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent p-6 text-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-300">Our Core Philosophy</p>
                    <p className="text-lg font-bold mt-1">Ethical Business, Transparent Documentation & On-Time Global Delivery</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6" id="why-us">
                <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider">
                  About Medhanya Enterprises
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                  Value Creation Through Trusted Global Partnerships
                </h2>
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                  <strong>Medhanya Enterprises</strong> is an international trading and indenting company specializing in quality Bulk Drugs, Specialty Chemicals, Pharmaceutical Excipients, Food Additives, and Sweeteners. Backed by an enthusiastic, technically skilled team, we bridge global manufacturers with audited, cost-competitive supply sources.
                </p>
                <div className="grid sm:grid-cols-2 gap-5 pt-2">
                  {reasons.map(([title, text, tone]) => (
                    <div key={title} className={`p-5 rounded-2xl bg-gradient-to-br border ${tone}`}>
                      <h4 className="font-extrabold text-base">{title}</h4>
                      <p className="text-sm text-slate-600 mt-1.5">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="quote" className="py-20 bg-gradient-to-br from-indigo-900 via-blue-900 to-teal-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6" id="contact">
                <span className="px-4 py-1.5 rounded-full bg-white/15 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
                  Get In Touch
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">Ready to Source Your Next Shipment?</h2>
                <p className="text-sky-100 text-base leading-relaxed">
                  Share your product requirements, target grade (USP/BP/FCC), and destination port. Our team will respond within 24 hours with specifications and our best quote.
                </p>
                <div className="space-y-4 pt-2 text-sm">
                  <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                    <span className="block text-xs uppercase tracking-wider text-amber-300 font-bold">Website</span>
                    <a href={contact.website} className="text-lg font-bold hover:underline">{contact.websiteLabel}</a>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                    <span className="block text-xs uppercase tracking-wider text-sky-300 font-bold">Email Us</span>
                    <a href={`mailto:${contact.email}`} className="text-lg font-bold hover:underline break-all">{contact.email}</a>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                    <span className="block text-xs uppercase tracking-wider text-emerald-300 font-bold">Mobile / WhatsApp</span>
                    <a href={contact.phoneHref} className="text-lg font-bold hover:underline">{contact.phone}</a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form onSubmit={sendInquiry} className="bg-white text-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-5">
                  <h3 className="text-2xl font-extrabold text-slate-900">Quick Quote & Sample Request</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="buyerName" className={labelClass}>Your Name *</label>
                      <input id="buyerName" name="name" required value={form.name} onChange={update} placeholder="e.g. Alexey Ivanov" className={fieldClass} />
                    </div>
                    <div>
                      <label htmlFor="buyerCompany" className={labelClass}>Company Name *</label>
                      <input id="buyerCompany" name="company" required value={form.company} onChange={update} placeholder="e.g. Global Foods Ltd." className={fieldClass} />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="buyerEmail" className={labelClass}>Business Email *</label>
                      <input id="buyerEmail" name="email" type="email" required value={form.email} onChange={update} placeholder="name@company.com" className={fieldClass} />
                    </div>
                    <div>
                      <label htmlFor="buyerCategory" className={labelClass}>Product Category</label>
                      <select id="buyerCategory" name="category" value={form.category} onChange={update} className={`${fieldClass} bg-white`}>
                        {quoteCategories.map((category) => (
                          <option key={category}>{category}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="buyerMessage" className={labelClass}>Required Products, Quantity & Destination Port *</label>
                    <textarea id="buyerMessage" name="message" rows={3} required value={form.message} onChange={update} placeholder="e.g. 5 MT Sucralose FCC, 10 MT Citric Acid Monohydrate CIF St. Petersburg..." className={fieldClass} />
                  </div>
                  <button type="submit" className="w-full py-4 rounded-xl font-extrabold text-white bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 hover:brightness-105 shadow-lg shadow-sky-500/30 transition text-base">
                    Send Inquiry via Email
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-slate-400 py-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-center sm:text-left">
          <div>
            <span className="font-extrabold text-white">MEDHANYA ENTERPRISES</span> — Unified We Succeed
          </div>
          <div>
            Web: <a href={contact.website} className="text-sky-400 hover:underline">{contact.websiteLabel}</a>
            {" | "}
            Email: <a href={`mailto:${contact.email}`} className="text-amber-400 hover:underline">{contact.email}</a>
            {" | "}
            Mob: {contact.phone}
          </div>
        </div>
      </footer>
    </>
  );
}
