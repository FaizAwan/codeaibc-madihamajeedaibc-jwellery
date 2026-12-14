# AURELLE — The Art of Fine Jewelry

A luxury jewelry e-commerce front end built with React 18, Vite, Tailwind CSS and Lucide icons.

## Features
- Home with hero, categories, featured grid, bestsellers, editorial gallery, gifting, reviews, newsletter
- Shop with category filters, search, price filter and sorting
- Product detail with image gallery, ring sizes, quantity, related products
- Cart & wishlist persisted in localStorage (demo store, no payments)
- Quick view modal, scroll reveals, toast notifications, responsive mobile nav

## Folder structure
```
src/
  components/   Navbar, Footer, ProductCard, QuickView, Toast, Reveal
  context/      StoreContext (cart + wishlist state)
  data/         products.js (catalogue)
  pages/        Home, Shop, ProductDetail, About, Contact, Cart, Wishlist
```

## Run locally
```
npm install
npm run dev      # development
npm run build    # production build in dist/
```

## Notes
- Product photos are Unsplash CDN placeholders — replace URLs in `src/data/products.js` with your own photography.
- Cart/wishlist data lives only in this browser (localStorage). Connect a real backend for production orders.