
export const metadata = { title: 'Pricing — FairByte' };

const tiers = [
  {
    name: 'Essential',
    priceMonthly: 49,
    features: ['Hosting & SSL', 'Weekly backups', 'Uptime monitoring', 'Minor text/image updates']
  },
  {
    name: 'Growth',
    priceMonthly: 149,
    features: ['Everything in Essential', 'Monthly SEO review', 'Performance tuning', 'Priority support']
  },
  {
    name: 'Scale',
    priceMonthly: 399,
    features: ['Everything in Growth', 'Custom features per month', 'Dedicated support hours', 'Quarterly roadmap']
  }
];

export default function PricingPage() {
  return (
    <div className="container-tight py-16">
      <h1 className="text-4xl font-extrabold text-slate-900">Pricing</h1>
      <p className="mt-3 text-slate-600 max-w-2xl">Simple plans that grow with you.</p>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {tiers.map((t) => (
          <div key={t.name} className="card p-8">
            <h3 className="text-xl font-bold text-slate-900">{t.name}</h3>
            <p className="mt-1 text-3xl font-extrabold">${"{"}t.priceMonthly{"}"}<span className="text-sm font-medium text-slate-500">/mo</span></p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {t.features.map((f) => <li key={f}>• {f}</li>)}
            </ul>
            <button className="btn btn-primary mt-6 w-full">Choose {t.name}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
