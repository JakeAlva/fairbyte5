
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-900/10 bg-white/80 backdrop-blur">
      <div className="container-tight flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" width={36} height={36} alt="FairByte logo" className="rounded-lg" />
          <span className="font-extrabold tracking-tight text-slate-800">FairByte</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {nav.map(n => (
            <Link key={n.href} href={n.href} className="text-slate-700 hover:text-slate-900">{n.label}</Link>
          ))}
          <Link href="/contact" className="btn btn-primary text-sm">Get a Quote</Link>
        </nav>

        <button className="md:hidden p-2" onClick={() => setOpen(v=>!v)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-900/10 bg-white">
          <div className="container-tight py-2 flex flex-col">
            {nav.map(n => (
              <Link key={n.href} href={n.href} className="px-1 py-3 text-slate-700 hover:text-slate-900" onClick={()=>setOpen(false)}>{n.label}</Link>
            ))}
            <Link href="/contact" className="btn btn-primary mt-2 self-start" onClick={()=>setOpen(false)}>Get a Quote</Link>
          </div>
        </div>
      )}
    </header>
  );
}
