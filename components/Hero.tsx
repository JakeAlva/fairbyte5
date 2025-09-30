
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-tight grid md:grid-cols-2 gap-10 items-center py-14 md:py-24">
        <div>
          <span className="inline-block rounded-full border border-brand-300/70 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            New • 2025
          </span>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
            Premium websites at <span className="text-brand-600">fair</span> prices.
          </h1>
          <p className="mt-4 text-lg text-slate-700">
            We design and build modern, blazing‑fast websites and apps for small businesses — without enterprise price tags.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">Start your project</Link>
            <Link href="/services" className="btn btn-ghost">Explore services</Link>
          </div>
          <ul className="mt-8 grid sm:grid-cols-3 gap-4 text-sm text-slate-600">
            <li className="card p-4"><strong className="block text-slate-900">Next.js + Tailwind</strong> Modern stack</li>
            <li className="card p-4"><strong className="block text-slate-900">SEO & Speed</strong> Built‑in best practices</li>
            <li className="card p-4"><strong className="block text-slate-900">Lifetime Support</strong> We’ve got your back</li>
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="card p-6">
            <Image src="/logo.png" alt="FairByte logo" width={800} height={360} className="w-full h-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
