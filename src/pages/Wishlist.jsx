import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { PRODUCTS, formatPrice } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  if (wishlist.length === 0) {
    return (
      <div className="flex flex-col items-center px-6 pb-24 pt-44 text-center">
        <Heart size={40} strokeWidth={1} className="text-gold-dark" />
        <h1 className="mt-6 font-display text-4xl">Your Wishlist is Empty</h1>
        <p className="mt-3 max-w-sm text-sm text-smoke">Tap the heart on any piece to save it here for later.</p>
        <Link to="/shop" className="btn-gold mt-8">Explore Collections</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-36 md:px-8">
      <Reveal>
        <h1 className="font-display text-4xl md:text-5xl">Wishlist</h1>
        <p className="mt-2 text-sm text-smoke">{wishlist.length} saved piece{wishlist.length !== 1 ? 's' : ''}</p>
      </Reveal>
      <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {wishlist.map((w) => {
          const full = PRODUCTS.find((p) => p.id === w.id);
          return (
            <Reveal key={w.id}>
              <article className="group">
                <div className="img-zoom relative aspect-[4/5] overflow-hidden bg-beige">
                  <Link to={`/product/${w.id}`}>
                    <img src={w.img} alt={w.name} loading="lazy" className="h-full w-full object-cover" />
                  </Link>
                </div>
                <div className="pt-4 text-center">
                  <Link to={`/product/${w.id}`} className="font-display text-xl hover:text-gold-dark">{w.name}</Link>
                  <p className="mt-1 text-sm text-gold-dark">{formatPrice(w.price)}</p>
                  <div className="mt-3 flex justify-center gap-2">
                    <button onClick={() => addToCart(full || w)} className="btn-outline !px-4 !py-2.5 text-[10px]"><ShoppingBag size={13} /> Add to Bag</button>
                    <button onClick={() => toggleWishlist(w)} aria-label="Remove from wishlist" className="border border-ink/20 px-3 py-2.5 hover:border-red-300 hover:text-red-700">
                      <Heart size={14} className="fill-gold text-gold" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}