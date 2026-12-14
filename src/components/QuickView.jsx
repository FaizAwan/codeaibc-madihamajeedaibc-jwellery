import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ShoppingBag, Star } from 'lucide-react';
import { formatPrice } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';

export default function QuickView({ product, onClose }) {
  const { addToCart, toggleWishlist, inWishlist } = useStore();
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(product.img);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  if (!product) return null;
  const wished = inWishlist(product.id);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Quick view ${product.name}`}>
      <div className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-ivory shadow-2xl md:grid-cols-2" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close quick view" className="absolute right-3 top-3 z-10 bg-ivory/80 p-2 hover:text-gold-dark">
          <X size={18} />
        </button>
        <div className="bg-beige">
          <img src={img} alt={product.name} className="h-64 w-full object-cover md:h-full" />
          <div className="flex gap-2 p-3">
            {[product.img, product.img2].map((src) => (
              <button key={src} onClick={() => setImg(src)} className={`h-14 w-14 overflow-hidden border ${img === src ? 'border-gold' : 'border-transparent'}`}>
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="p-7 md:p-9">
          <p className="eyebrow">{product.badge || 'AURELLE Atelier'}</p>
          <h3 className="mt-2 font-display text-3xl">{product.name}</h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-smoke"><Star size={12} className="fill-gold text-gold" /> {product.rating} ({product.reviews} reviews)</p>
          <p className="mt-3 flex items-baseline gap-3">
            <span className="font-display text-2xl text-gold-dark">{formatPrice(product.price)}</span>
            {product.oldPrice && <s className="text-sm text-smoke">{formatPrice(product.oldPrice)}</s>}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-smoke">{product.description}</p>
          <dl className="mt-4 space-y-1 text-xs text-smoke">
            <div className="flex gap-2"><dt className="w-20 uppercase tracking-wider">Material</dt><dd className="text-ink">{product.material}</dd></div>
            <div className="flex gap-2"><dt className="w-20 uppercase tracking-wider">Gemstone</dt><dd className="text-ink">{product.gemstone}</dd></div>
          </dl>
          <div className="mt-6 flex items-center gap-3">
            <label htmlFor="qv-qty" className="text-[10px] uppercase tracking-widest2 text-smoke">Qty</label>
            <input id="qv-qty" type="number" min="1" max="9" value={qty} onChange={(e) => setQty(Math.max(1, Math.min(9, +e.target.value)))} className="w-16 border border-ink/20 px-2 py-2 text-center" />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button onClick={() => { addToCart(product, null, qty); onClose(); }} className="btn-gold flex-1"><ShoppingBag size={15} /> Add to Bag</button>
            <button onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist" className="btn-outline px-4">
              <Heart size={15} className={wished ? 'fill-gold text-gold' : ''} />
            </button>
          </div>
          <Link to={`/product/${product.id}`} onClick={onClose} className="mt-4 block text-center text-[11px] uppercase tracking-widest2 text-smoke underline underline-offset-4 hover:text-gold-dark">
            View full details
          </Link>
        </div>
      </div>
    </div>
  );
}