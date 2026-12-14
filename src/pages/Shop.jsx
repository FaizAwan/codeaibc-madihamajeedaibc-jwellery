import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS, formatPrice, CATEGORIES } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import QuickView from '../components/QuickView.jsx';
import Reveal from '../components/Reveal.jsx';

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'name', label: 'Name A–Z' },
];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const cat = params.get('cat') || 'all';

  const [query, setQuery] = useState(q);
  const [sort, setSort] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(20000);
  const [quick, setQuick] = useState(null);

  // Keep the local search box in sync when the URL param changes
  // (e.g. the user searches from the navbar while already on /shop).
  useEffect(() => { setQuery(q); }, [q]);

  const setParam = (key, value, def) => {
    const next = new URLSearchParams(params);
    if (!value || value === def) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchCat = cat === 'all' || p.category === cat;
      const t = query.trim().toLowerCase();
      const matchQ = !t || p.name.toLowerCase().includes(t) ||
        p.material.toLowerCase().includes(t) || p.category.toLowerCase().includes(t);
      return matchCat && matchQ && p.price <= maxPrice;
    });
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [cat, query, sort, maxPrice]);

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <Reveal>
        <p className="eyebrow">The Collections</p>
        <h1 className="font-serif text-4xl md:text-5xl mt-3 mb-8">Shop Fine Jewelry</h1>
      </Reveal>

      {/* Category pills — client-side Links so filters and scroll state are preserved */}
      <div className="flex flex-wrap gap-3 mb-8">
        {[{ id: 'all', label: 'All Jewelry' }, ...CATEGORIES].map((c) => (
          <Link
            key={c.id}
            to={c.id === 'all' ? '/shop' : `/shop?cat=${encodeURIComponent(c.id)}`}
            className={
              'px-5 py-2 text-xs uppercase tracking-widest border transition-colors ' +
              (cat === c.id
                ? 'bg-[--color-black] text-[--color-ivory] border-[--color-black]'
                : 'border-neutral-300 text-neutral-600 hover:border-[--color-gold] hover:text-[--color-gold]')
            }
          >
            {c.label}
          </Link>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-4 md:items-center mb-10">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            aria-label="Search products"
            className="field pl-10"
            placeholder="Search rings, necklaces, gemstones…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onBlur={() => setParam('q', query, '')}
          />
        </div>
        <div className="flex items-center gap-3">
          <SlidersHorizontal size={18} className="text-neutral-500" />
          <label htmlFor="maxp" className="text-xs uppercase tracking-widest whitespace-nowrap">
            Up to {formatPrice(maxPrice)}
          </label>
          <input
            id="maxp"
            type="range"
            min="500"
            max="20000"
            step="500"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="accent-[--color-gold]"
          />
        </div>
        <div>
          <label htmlFor="sort" className="sr-only">Sort products</label>
          <select id="sort" className="field" value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24 border border-neutral-200">
          <p className="font-serif text-2xl mb-2">No pieces match your search.</p>
          <p className="text-neutral-500 mb-6">Try a different keyword, category or price range.</p>
          <button
            className="btn-outline"
            onClick={() => { setQuery(''); setMaxPrice(20000); setParams(new URLSearchParams(), { replace: true }); }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-neutral-500 mb-6">{filtered.length} piece{filtered.length !== 1 && 's'}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={i * 40}>
                <ProductCard product={p} onQuickView={() => setQuick(p)} />
              </Reveal>
            ))}
          </div>
        </>
      )}

      {quick && <QuickView product={quick} onClose={() => setQuick(null)} />}
    </main>
  );
}