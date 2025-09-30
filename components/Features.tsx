
import { Zap, ShieldCheck, Gauge, Code2, LineChart, MonitorSmartphone } from 'lucide-react';

const items = [
  { icon: Zap, title: "Lightning-fast", desc: "Static optimization, image compression, and edge caching out of the box." },
  { icon: ShieldCheck, title: "Secure by default", desc: "Modern frameworks and best practices keep your site locked down." },
  { icon: Gauge, title: "Core Web Vitals", desc: "CLS, LCP, and TBT tuned for top-tier Lighthouse scores." },
  { icon: Code2, title: "Clean code", desc: "Readable, maintainable components with a scalable design system." },
  { icon: LineChart, title: "SEO built-in", desc: "Metadata, sitemaps, and semantic HTML help your site get discovered." },
  { icon: MonitorSmartphone, title: "Responsive", desc: "Looks gorgeous on phones, tablets, and desktops." },
];

export default function Features() {
  return (
    <section className="container-tight py-16">
      <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 text-center">Why choose FairByte?</h2>
      <p className="mt-3 text-slate-600 text-center max-w-2xl mx-auto">
        An expert-crafted stack that balances performance, design, and price.
      </p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(({icon:Icon, title, desc}) => (
          <div key={title} className="card p-6">
            <Icon className="h-6 w-6 text-brand-600" />
            <h3 className="mt-3 font-semibold text-slate-900">{title}</h3>
            <p className="mt-1 text-slate-600 text-sm">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
