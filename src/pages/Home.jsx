import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Gift, Heart, Gem, Sparkles } from 'lucide-react';
import { PRODUCTS, CATEGORIES, formatPrice } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import QuickView from '../components/QuickView.jsx';
import Reveal from '../components/Reveal.jsx';

const HERO = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=2000&q=80';
const BRAND_IMG = 'https://images.unsplash.com/photo-1601121141461-72d6bba4cd1a?auto=format&fit=crop&w=1200&q=80';
const GALLERY = [
  'https://images.unsplash.com/photo-1599643478518-a1a3a4d0a1d5?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1630019852942-f8929698a76c?auto=format&fit=crop&w=1200&q=80',
];
const REVIEWS = [
  { name: 'Isabella Laurent', role: 'Paris', text: 'The Étoile ring exceeded every expectation. The packaging alone felt like a ceremony — my fiancée wept.', rating: 5 },
  { name: 'Charlotte Reeves', role: 'London', text: 'I have bought from every major maison. AURELLE is the only one where the craftsmanship genuinely rivals the price.', rating: 5 },
  { name: 'Amara Okafor', role: 'New York', text: 'The Lumière necklace has not left my neck in eight months. It still looks the day it arrived.', rating: 5 },
  { name: 'Sofia Marchetti', role: 'Milan', text: 'Impeccable service. They resized my Rivière bracelet within a week, with handwritten notes at every step.', rating: 4 },
];
const GIFTS = [
  { title: 'Anniversary Gifts', desc: 'Mark the years with diamonds that last forever.', icon: Heart },
  { title: 'Wedding Jewelry', desc: 'Bridal pieces made for the day — and every day after.', icon: Gem },
  { title: 'Birthday Gifts', desc: 'A birthstone or brilliant, chosen with intention.', icon: Gift },
  { title: 'Special Occasions', desc: 'Milestones deserve masterpieces.', icon: Sparkles },
];

export default function Home() {
  const [quick, setQuick] = useState(null);
  const featured = PRODUCTS.slice(0, 8);
  const bestsellers = PRODUCTS.filter((p) => p.badge === 'Best Seller' || p.rating >= 4.9).slice(0, 4);
  const [email, setEmail] = useState('');
  const [newsMsg, setNewsMsg] = useState('');
  const subscribe = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setNewsMsg('Please enter a valid email address.'); return; }
    setNewsMsg('Merci — you are on the list. A touch of luxury is on its way.');
    setEmail('');
  };

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen items-end justify-center overflow-hidden">
        <img src={HERO} alt="AURELLE fine jewelry campaign" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-ink/20" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 pb-24 text-center text-ivory md:pb-32">
          <p className="hero-rise eyebrow !text-gold-light" style={{ animationDelay: '0.2s' }}>Maison AURELLE · Est. 1998</p>
          <h1 className="hero-rise mt-5 font-display text-5xl leading-[1.05] md:text-7xl lg:text-8xl" style={{ animationDelay: '0.4s' }}>
            Timeless Beauty.<br /><em className="font-normal text-gold-light">Endless Elegance.</em>
          </h1>
          <p className="hero-rise mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-ivory/85 md:text-lg" style={{ animationDelay: '0.6s' }}>
            Discover exquisite jewelry crafted to celebrate your most beautiful moments.
          </p>
          <div className="hero-rise mt-10 flex flex-wrap justify-center gap-4" style={{ animationDelay: '0.8s' }}>
            <Link to="/shop" className="btn-gold !bg-gold hover:!bg-gold-dark">Explore Collection <ArrowRight size={15} /></Link>
            <Link to="/shop/rings" className="btn-outline !border-ivory/60 !text-ivory hover:!border-gold hover:!text-gold">Shop Now</Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">Curated Selection</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Shop by Category</h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 70}>
              <Link to={`/shop/${c.slug}`} className="img-zoom group relative block aspect-[4/5] overflow-hidden bg-beige md:aspect-[3/4]">
                <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-ivory md:p-7">
                  <h3 className="font-display text-xl md:text-2xl">{c.name}</h3>
                  <span className="mt-1 inline-block text-[10px] uppercase tracking-widest2 text-gold-light opacity-0 transition-all duration-300 group-hover:opacity-100">Discover →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="bg-beige/60 py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">The Edit</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">Featured Collection</h2>
            </div>
            <Link to="/shop" className="text-[11px] uppercase tracking-widest2 text-gold-dark underline underline-offset-4 hover:text-ink">View All</Link>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 70}><ProductCard product={p} onQuickView={setQuick} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="img-zoom overflow-hidden">
            <img src={BRAND_IMG} alt="AURELLE atelier craftsmanship" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Our Maison</p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">Crafted with Passion.<br />Designed to Last.</h2>
            <p className="mt-6 max-w-lg leading-relaxed text-smoke">
              For over twenty-five years, AURELLE has pursued a single ideal: jewelry that outlives trends. Each piece begins as a hand sketch in our Paris atelier, is shaped from responsibly sourced 18k gold and platinum, and is finished by master jewelers who sign their work with pride.
            </p>
            <p className="mt-4 max-w-lg leading-relaxed text-smoke">
              We use only conflict-free, GIA-certified diamonds and gemstones — because true luxury carries a clear conscience.
            </p>
            <Link to="/about" className="btn-outline mt-8">Our Story <ArrowRight size={15} /></Link>
          </Reveal>
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="bg-ink py-24 text-ivory">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal className="text-center">
            <p className="eyebrow !text-gold-light">Most Loved</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Bestsellers</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {bestsellers.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <Link to={`/product/${p.id}`} className="img-zoom group block">
                  <div className="aspect-[4/5] overflow-hidden bg-ink/40">
                    <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <h3 className="mt-4 font-display text-xl group-hover:text-gold-light">{p.name}</h3>
                  <p className="mt-1 text-sm text-gold-light">{formatPrice(p.price)}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-ivory/60"><Star size={12} className="fill-gold text-gold" /> {p.rating} · {p.reviews} reviews</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CAMPAIGN GALLERY */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">Campaign</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">The Lumière Edit</h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {GALLERY.map((src, i) => (
            <Reveal key={src} delay={i * 90} className={i % 2 === 1 ? 'md:mt-16' : ''}>
              <div className="img-zoom aspect-[3/4] overflow-hidden bg-beige">
                <img src={src} alt={`AURELLE campaign editorial ${i + 1}`} loading="lazy" className="h-full w-full object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GIFTING */}
      <section className="bg-beige/60 py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal className="text-center">
            <p className="eyebrow">Special Collection</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">The Art of Gifting</h2>
            <p className="mx-auto mt-4 max-w-xl text-smoke">Every AURELLE piece arrives in our signature ivory box, tied by hand with a gold ribbon.</p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GIFTS.map((g, i) => (
              <Reveal key={g.title} delay={i * 80}>
                <Link to="/shop" className="group block border border-ink/10 bg-ivory p-8 text-center transition-all duration-300 hover:border-gold hover:shadow-[0_20px_50px_-20px_rgba(198,161,91,0.4)]">
                  <g.icon size={26} strokeWidth={1.2} className="mx-auto text-gold-dark" />
                  <h3 className="mt-4 font-display text-2xl">{g.title}</h3>
                  <p className="mt-2 text-sm text-smoke">{g.desc}</p>
                  <span className="mt-4 inline-block text-[10px] uppercase tracking-widest2 text-gold-dark">Explore →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">Testimonials</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Words from Our Clients</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 80}>
              <figure className="flex h-full flex-col border border-ink/10 bg-white p-7">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={14} className={s < r.rating ? 'fill-gold' : 'text-ink/20'} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-smoke">“{r.text}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-beige font-display text-lg text-gold-dark" aria-hidden="true">{r.name[0]}</span>
                  <span>
                    <span className="block text-sm font-medium">{r.name}</span>
                    <span className="block text-xs text-smoke">{r.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* NEWSLETTER + CONTACT */}
      <section className="relative overflow-hidden bg-ink py-24 text-ivory">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <p className="eyebrow !text-gold-light">Newsletter</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">A Touch of Luxury,<br />Delivered to You.</h2>
            <form onSubmit={subscribe} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row" noValidate>
              <label htmlFor="news-email" className="sr-only">Email address</label>
              <input id="news-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="flex-1 border border-ivory/25 bg-transparent px-4 py-3.5 text-sm placeholder:text-ivory/40 focus:border-gold focus:outline-none" />
              <button type="submit" className="btn-gold !bg-gold hover:!bg-gold-dark">Subscribe</button>
            </form>
            {newsMsg && <p className="mt-4 text-xs text-gold-light" role="status">{newsMsg}</p>}
            <div className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-3 text-sm text-ivory/60">
              <a href="mailto:care@aurelle.com" className="hover:text-gold">care@aurelle.com</a>
              <a href="tel:+33142000000" className="hover:text-gold">+33 1 42 00 00 00</a>
              <span>12 Place Vendôme, Paris</span>
            </div>
            <Link to="/contact" className="mt-8 inline-block text-[11px] uppercase tracking-widest2 text-gold underline underline-offset-4 hover:text-gold-light">Contact Our Concierge</Link>
          </Reveal>
        </div>
      </section>

      {quick && <QuickView product={quick} onClose={() => setQuick(null)} />}
    </>
  );
}