import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const subscribe = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMsg('Please enter a valid email address.'); return; }
    setMsg('Welcome to the world of AURELLE. Thank you for subscribing.');
    setEmail('');
  };

  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl tracking-[0.3em]">AURELLE</p>
          <p className="mt-1 text-[9px] uppercase tracking-widest2 text-gold">Fine Jewelry</p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
            Timeless fine jewelry, handcrafted in our ateliers from responsibly sourced gold and conflict-free diamonds since 1998.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" onClick={(e) => e.preventDefault()} aria-label="Social media link" className="border border-ivory/20 p-2.5 transition-colors hover:border-gold hover:text-gold">
                <Icon size={16} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="text-[11px] uppercase tracking-widest2 text-gold">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm text-ivory/70">
            {[['Home', '/'], ['Collections', '/shop'], ['Rings', '/shop/rings'], ['Necklaces', '/shop/necklaces'], ['About Us', '/about'], ['Contact', '/contact']].map(([label, to]) => (
              <li key={label}><Link to={to} className="transition-colors hover:text-gold">{label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-[11px] uppercase tracking-widest2 text-gold">Customer Care</h3>
          <ul className="mt-5 space-y-3 text-sm text-ivory/70">
            <li className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0 text-gold/70" /> 12 Place Vendôme, 75001 Paris, France</li>
            <li className="flex items-start gap-2"><Phone size={15} className="mt-0.5 shrink-0 text-gold/70" /> +33 1 42 00 00 00</li>
            <li className="flex items-start gap-2"><Mail size={15} className="mt-0.5 shrink-0 text-gold/70" /> care@aurelle.com</li>
            <li>Mon–Sat, 10:00–19:00 CET</li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] uppercase tracking-widest2 text-gold">Newsletter</h3>
          <p className="mt-5 text-sm text-ivory/60">Receive private previews and atelier stories.</p>
          <form onSubmit={subscribe} className="mt-4" noValidate>
            <label htmlFor="footer-email" className="sr-only">Email address</label>
            <input id="footer-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="w-full border border-ivory/25 bg-transparent px-4 py-3 text-sm placeholder:text-ivory/40 focus:border-gold focus:outline-none" />
            <button type="submit" className="mt-3 w-full bg-gold py-3 text-[11px] uppercase tracking-widest2 text-white transition-colors hover:bg-gold-dark">Subscribe</button>
            {msg && <p className="mt-3 text-xs text-gold" role="status">{msg}</p>}
          </form>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-6 text-center text-[11px] tracking-wider text-ivory/40">
        © {new Date().getFullYear()} AURELLE Fine Jewelry. All rights reserved. Demo storefront — no real transactions.
      </div>
    </footer>
  );
}