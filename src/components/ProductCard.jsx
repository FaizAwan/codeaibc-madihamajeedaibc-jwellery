import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { formatPrice } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, toggleWishlist, inWishlist } = useStore();
  const wished = inWishlist(product.id);

  return (
    <article className="group">
      <div className="img-zoom relative aspect-[4/5] overflow-hidden bg-beige">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
          <img src={product.img} alt={product.name} loading="lazy" className="h-full w-full object-cover" />
        </Link>
        {product.badge && (
          <span className="absolute left-3 top-3 bg-ink/90 px-3 py-1 text-[9px] uppercase tracking-widest2 text-ivory">{product.badge}</span>
        )}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-stretch transition-transform duration-300 group-hover:translate-y-0">
          <button onClick={() => onQuickView(product)} className="flex flex-1 items-center justify-center gap-2 bg-ink/90 py-3 text-[10px] uppercase tracking-widest2 text-ivory hover:bg-ink">
            <Eye size={14} /> Quick View
          </button>
          <button onClick={() => addToCart(product)} className="flex flex-1 items-center justify-center gap-2 bg-gold py-3 text-[10px] uppercase tracking-widest2 text-white hover:bg-gold-dark">
            <ShoppingBag size={14} /> Add
          </button>
        </div>
      </div>
      <div className="pt-4 text-center">
        <button onClick={() => toggleWishlist(product)} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'} className="float-right mt-0.5 p-1 transition-colors hover:text-gold-dark" aria-pressed={wished}>
          <Heart size={16} strokeWidth={1.5} className={wished ? 'fill-gold text-gold' : ''} />
        </button>
        <p className="text-[10px] uppercase tracking-widest2 text-smoke">{product.material}</p>
        <Link to={`/product/${product.id}`} className="mt-1 block font-display text-xl hover:text-gold-dark">{product.name}</Link>
        <p className="mt-1 flex items-center justify-center gap-2 text-sm">
          <span className="text-gold-dark">{formatPrice(product.price)}</span>
          {product.oldPrice && <s className="text-smoke/70">{formatPrice(product.oldPrice)}</s>}
        </p>
        <p className="mt-1 flex items-center justify-center gap-1 text-xs text-smoke">
          <Star size={12} className="fill-gold text-gold" /> {product.rating} · {product.reviews} reviews
        </p>
      </div>
    </article>
  );
}