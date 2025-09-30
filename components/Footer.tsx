
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-slate-900/10 bg-white">
      <div className="container-tight py-10 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-semibold text-slate-900">FairByte</h3>
          <p className="mt-2 text-sm text-slate-600">
            Budget-friendly web & app development — modern, fast, and fairly priced.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Company</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><Link href="/services" className="hover:text-slate-900">Services</Link></li>
            <li><Link href="/pricing" className="hover:text-slate-900">Pricing</Link></li>
            <li><Link href="/contact" className="hover:text-slate-900">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Legal</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><Link href="#" className="hover:text-slate-900">Terms</Link></li>
            <li><Link href="#" className="hover:text-slate-900">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="mt-3 text-sm text-slate-600">
            Email: <a className="underline" href="mailto:hello@fairbyte.dev">hello@fairbyte.dev</a>
          </p>
        </div>
      </div>
      <div className="border-t border-slate-900/10 text-center py-4 text-xs text-slate-500">
        © {new Date().getFullYear()} FairByte. All rights reserved.
      </div>
    </footer>
  );
}
