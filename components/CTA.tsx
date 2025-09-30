
import Link from 'next/link';

export default function CTA() {
  return (
    <section className="container-tight py-16">
      <div className="card p-8 md:p-12 text-center">
        <h2 className="text-3xl font-extrabold text-slate-900">Ready to level up your site?</h2>
        <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
          Tell us about your project and get a same‑day quote. Simple, transparent, fair.
        </p>
        <div className="mt-6">
          <Link href="/contact" className="btn btn-primary">Get a Quote</Link>
        </div>
      </div>
    </section>
  );
}
