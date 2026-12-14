import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Minus, Plus, ChevronLeft } from 'lucide-react';
import { PRODUCTS, formatPrice } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import QuickView from '../components/QuickView.jsx';
import Reveal from '../components/Reveal.jsx';

const SIZES = ['4', '4.5', '5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9'];

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === Number(id));
  const [img, setImg] = useState(product?.img);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [quick, setQuick] = useState(null);
  const { addToCart, toggleWishlist, inWishlist } = useStore();

  useEffect(() => {
    setImg(product?.img);
    setSize(null); setQty(1); setSizeError(false);
  }, [id, product]);

  if (!product) {
    return (
      <div className="px-6 pb-24 pt-40 text-center">
        <h1 className="font-display text-4xl">Piece not found</h1>
        <Link to="/shop" className="btn-gold mt-8">Back to Collections</Link>
      </div>
    );
  }

  const needsSize = ['rings', 'wedding'].includes(product.category);
  const wished = inWishlist(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category)
    .concat(PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, 4);

  const handleAdd = () => {
    if (needsSize && !size) { setSizeError(true); return; }
    addToCart(product, needsSize ? size : null, qty);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-8">
      <Link to="/shop" className="inline-flex items-center gap-1 text-[11px] uppercase tracking-widest2 text-smoke hover:text-gold-dark">
        <ChevronLeft size={14} /> Back to Collections
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="img-zoom aspect-square overflow-hidden bg-beige">
            <img src={img} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="mt-4 flex gap-3">
            {[product.img, product.img2].map((src) => (
              <button key={src} onClick={() => setImg(src)} aria-label="View alternate image"
                className={`h-20 w-20 overflow-hidden border transition-colors ${img === src ? 'border-gold' : 'border-ink/10 hover:border-ink/40'}`}>
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <Reveal>
          {product.badge && <span className="inline-block bg-ink px-3 py-1 text-[9px] uppercase tracking-widest2 text-ivory">{product.badge}</span>}
          <h1 className="mt-3 font-display text-4xl md:text-5xl">{product.name}</h1>
          <p className="mt-2 flex items-center gap-1 text-sm text-smoke">
            <Star size={14} className="fill-gold text-gold" /> {product.rating} · {product.reviews} client reviews
          </p>
          <p className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-3xl text-gold-dark">{formatPrice(product.price)}</span>
            {product.oldPrice && <s className="text-smoke">{formatPrice(product.oldPrice)}</s>}
            {product.oldPrice && <span className="bg-gold/15 px-2 py-0.5 text-xs text-gold-dark">Save {formatPrice(product.oldPrice - product.price)}</span>}
          </p>
          <p className="mt-6 leading-relaxed text-smoke">{product.description}</p>

          <dl className="mt-6 space-y-2 border-y border-ink/10 py-5 text-sm">
            <div className="flex gap-3"><dt className="w-24 uppercase tracking-wider text-smoke">Material</dt><dd>{product.material}</dd></div>
            <div className="flex gap-3"><dt className="w-24 uppercase tracking-wider text-smoke">Gemstone</dt><dd>{product.gemstone}</dd></div>
          </dl>

          {needsSize && (
            <fieldset className="mt-6">
              <legend className="text-[11px] uppercase tracking-widest2">Ring Size (US)</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {SIZES.map((s) => (
                  <button key={s} onClick={() => { setSize(s); setSizeError(false); }} aria-pressed={size === s}
                    className={`h-10 w-12 border text-sm transition-colors ${size === s ? 'border-ink bg-ink text-ivory' : 'border-ink/20 hover:border-gold'}`}>
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && <p className="mt-2 text-xs text-red-700" role="alert">Please select a ring size before adding to bag.</p>}
            </fieldset>
          )}

          <div className="mt-7 flex items-center gap-4">
            <div className="flex items-center border border-ink/20">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="p-3 hover:text-gold-dark"><Minus size={14} /></button>
              <span className="w-10 text-center text-sm" aria-live="polite">{qty}</span>
              <button onClick={() => setQty(Math.min(9, qty + 1))} aria-label="Increase quantity" className="p-3 hover:text-gold-dark"><Plus size={14} /></button>
            </div>
            <button onClick={handleAdd} className="btn-gold flex-1"><ShoppingBag size={15} /> Add to Bag</button>
            <button onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist" aria-pressed={wished} className="btn-outline px-4">
              <Heart size={16} className={wished ? 'fill-gold text-gold' : ''} />
            </button>
          </div>
          <p className="mt-4 text-xs text-smoke">Complimentary insured delivery · 30-day returns · Lifetime cleaning service</p>
        </Reveal>
      </div>

      {/* Related */}
      <section className="mt-24">
        <Reveal><h2 className="font-display text-3xl md:text-4xl">You May Also Love</h2></Reveal>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {related.map((p, i) => (
            <Reveal key={p.id} delay={i * 70}><ProductCard product={p} onQuickView={setQuick} /></Reveal>
          ))}
        </div>
      </section>
      {quick && <QuickView product={quick} onClose={() => setQuick(null)} />}
    </div>
  );
}