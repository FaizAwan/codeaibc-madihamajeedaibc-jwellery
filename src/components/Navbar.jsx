import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Heart, User, ShoppingBag, Menu, X, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Collections' },
  { to: '/shop?cat=rings', label: 'Rings' },
  { to: '/shop?cat=necklaces', label: 'Necklaces' },
  { to: '/shop?cat=earrings', label: 'Earrings' },
  { to: '/shop?cat=bracelets', label: 'Bracelets' },
  { to: '/about', label: 'About Us' },
];

export default function Navbar() {
  const { cart, wishlist } = useStore();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState('');

  const onScroll = () => setScrolled(window.scrollY > 40);
  useEffect(() => {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    if (!term.trim()) return;
    navigate(`/shop?q=${encodeURIComponent(term.trim())}`);
    setSearchOpen(false);
    setOpen(false);
    setTerm('');
  };

  const solid = scrolled || open;

  return (
    <header
      className={
        'fixed top-0 inset-x-0 z-50 transition-all duration-300 ' +
        (solid
          ? 'bg-[--color-ivory]/95 backdrop-blur border-b border-neutral-200 shadow-sm'
          : 'bg-transparent')
      }
    >
      {/* Subtle top gradient scrim so header text stays readable over the hero image */}
      {!solid && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(10,8,6,0.65), rgba(10,8,6,0))' }}
        />
      )}

      <nav className={'relative max-w-7xl mx-auto px-6 flex items-center justify-between h-16 md:h-20 ' + (solid ? 'text-[--color-black]' : 'text-[--color-ivory]')}>
        <button
          className="md:hidden p-2 -ml-2"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link to="/" className="font-serif text-xl md:text-2xl tracking-[0.35em] uppercase">
          Aurelle
        </Link>

        <ul className="hidden md:flex items-center gap-7 text-[11px] uppercase tracking-[0.2em]">
          {LINKS.map((l) => (
            <li key={l.label}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  'hover:text-[--color-gold] transition-colors ' +
                  (isActive && l.to === '/' ? 'text-[--color-gold]' : '')
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 md:gap-2">
          <button className="p-2" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}>
            <Search size={19} />
          </button>
          <Link to="/wishlist" className="p-2 relative" aria-label={`Wishlist, ${wishlist.length} items`}>
            <Heart size={19} />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[--color-gold] text-[--color-black] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                {wishlist.length}
              </span>
            )}
          </Link>
          {/* Account icon routes to Client Care (contact) for now */}
          <Link to="/contact" className="hidden sm:block p-2" aria-label="Account and client care">
            <User size={19} />
          </Link>
          <Link to="/cart" className="p-2 relative" aria-label={`Shopping bag, ${cart.length} items`}>
            <ShoppingBag size={19} />
            {cart.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[--color-gold] text-[--color-black] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {searchOpen && (
        <div className="relative bg-[--color-ivory] border-b border-neutral-200">
          <form onSubmit={submitSearch} className="max-w-7xl mx-auto px-6 py-4 flex gap-3">
            <label htmlFor="nav-search" className="sr-only">Search jewelry</label>
            <input
              id="nav-search"
              autoFocus
              className="field flex-1"
              placeholder="Search the collections…"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
            <button type="submit" className="btn-gold">Search</button>
          </form>
        </div>
      )}

      {/* Mobile drawer */}
      <div
        className={
          'md:hidden fixed inset-x-0 top-16 bottom-0 bg-[--color-ivory] text-[--color-black] transition-transform duration-300 overflow-y-auto ' +
          (open ? 'translate-x-0' : 'translate-x-full')
        }
      >
        <ul className="px-6 py-8 space-y-1">
          {LINKS.map((l) => (
            <li key={l.label}>
              <NavLink
                to={l.to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-4 border-b border-neutral-100 text-sm uppercase tracking-[0.2em]"
              >
                {l.label}
                <ChevronRight size={16} className="text-[--color-gold]" />
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-4 border-b border-neutral-100 text-sm uppercase tracking-[0.2em]"
            >
              Account &amp; Client Care
              <ChevronRight size={16} className="text-[--color-gold]" />
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
}