
export const metadata = { title: 'Services — FairByte' };

const services = [
  { title: 'Starter Site', price: '$799', items: ['1‑3 pages', 'Responsive design', 'Contact form', 'Basic SEO'] },
  { title: 'Business Site', price: '$1,999', items: ['Up to 8 pages', 'Blog/Case Studies', 'Analytics + SEO', 'CMS (optional)'] },
  { title: 'E‑commerce', price: 'from $2,999', items: ['Product catalog', 'Cart & checkout', 'Payments', 'Admin training'] },
];

export default function ServicesPage() {
  return (
    <div className="container-tight py-16">
      <h1 className="text-4xl font-extrabold text-slate-900">Services</h1>
      <p className="mt-3 text-slate-600 max-w-2xl">From a clean landing page to fully custom web apps, we deliver fast.</p>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {services.map(s => (
          <div key={s.title} className="card p-6">
            <h3 className="text-xl font-bold text-slate-900">{s.title}</h3>
            <p className="mt-1 text-brand-600 font-semibold">{s.price}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {s.items.map(it => <li key={it}>• {it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
