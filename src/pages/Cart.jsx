import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice } from '../data/products.js';
import Reveal from '../components/Reveal.jsx';

export default function Cart() {
  const { cart, cartTotal, updateQty, removeFromCart } = useStore();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center px-6 pb-24 pt-44 text-center">
        <ShoppingBag size={40} strokeWidth={1} className="text-gold-dark" />
        <h1 className="mt-6 font-display text-4xl">Your Bag is Empty</h1>
        <p className="mt-3 max-w-sm text-sm text-smoke">Beautiful things are waiting. Explore our collections to begin.</p>
        <Link to="/shop" className="btn-gold mt-8">Explore Collections</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-36 md:px-8">
      <Reveal>
        <h1 className="font-display text-4xl md:text-5xl">Your Bag</h1>
        <p className="mt-2 text-sm text-smoke">{cart.length} item{cart.length !== 1 ? 's' : ''} · complimentary insured shipping</p>
      </Reveal>

      <div className="mt-10 grid gap-12 lg:grid-cols-3">
        <ul className="divide-y divide-ink/10 lg:col-span-2">
          {cart.map((item) => (
            <li key={item.key} className="flex gap-5 py-6">
              <img src={item.img} alt={item.name} className="h-28 w-24 shrink-0 bg-beige object-cover" />
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link to={`/product/${item.id}`} className="font-display text-xl hover:text-gold-dark">{item.name}</Link>
                    {item.size && <p className="mt-0.5 text-xs text-smoke">Ring size: {item.size}</p>}
                  </div>
                  <p className="text-gold-dark">{formatPrice(item.price * item.qty)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <div className="flex items-center border border-ink/20">
                    <button onClick={() => updateQty(item.key, item.qty - 1)} aria-label="Decrease quantity" className="p-2.5 hover:text-gold-dark"><Minus size={13} /></button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button onClick={() => updateQty(item.key, item.qty + 1)} aria-label="Increase quantity" className="p-2.5 hover:text-gold-dark"><Plus size={13} /></button>
                  </div>
                  <button onClick={() => removeFromCart(item.key)} className="flex items-center gap-1 text-xs uppercase tracking-wider text-smoke hover:text-red-700">
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit border border-ink/10 bg-white p-8 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl">Order Summary</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-smoke">Subtotal</dt><dd>{formatPrice(cartTotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-smoke">Shipping</dt><dd className="text-gold-dark">Complimentary</dd></div>
            <div className="flex justify-between border-t border-ink/10 pt-3 text-base"><dt>Total</dt><dd className="font-display text-2xl text-gold-dark">{formatPrice(cartTotal)}</dd></div>
          </dl>
          <button className="btn-gold mt-6 w-full">Proceed to Checkout</button>
          <p className="mt-3 text-center text-[11px] text-smoke">Demo storefront — checkout is not connected to a payment provider.</p>
          <Link to="/shop" className="mt-4 block text-center text-[11px] uppercase tracking-widest2 text-smoke underline underline-offset-4 hover:text-gold-dark">Continue Shopping</Link>
        </aside>
      </div>
    </div>
  );
}