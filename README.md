# AURA - https://aurastorein.netlify.app/

A clean, minimal e-commerce SPA built with React, Redux, and Tailwind CSS. Product data is pulled live from the Fake Store API, prices are converted to INR, and cart/wishlist state persists in `localStorage`.

## What's inside

- **Catalog & Filtering:** Browse products by category or search directly from the header bar.
- **Product Details:** Individual pages with ratings, descriptions, quantity picker, and delivery/payment info.
- **Cart & Wishlist:** Add/remove items, update quantities, and automatic INR subtotal + shipping calculation. Saved locally so refreshing doesn't wipe it.
- **Hero Carousel & FAQ Accordion:** Simple landing page layout with a policy/features strip and Privacy/T&C modals.
- **Login Validation:** Basic email/password validation on the sign-in screen.
- **Unit Tests:** Basic coverage for product cards and login validation using Vitest + React Testing Library.

## Stack

- React (Vite)
- Redux + `redux-thunk`
- React Router DOM
- Tailwind CSS v3.4
- `react-icons`
- Vitest + React Testing Library
- API: [Fake Store API](https://fakestoreapi.com/)

## Folder structure

```text
src/
  components/
    Header.jsx
    Footer.jsx
    Hero.jsx
    Features.jsx
    Faq.jsx
    Modal.jsx
    Filter.jsx
    ProductCard.jsx
  pages/
    Home.jsx
    Product.jsx
    Cart.jsx
    Wishlist.jsx
    Login.jsx
  redux/
    store.js
    products.js
    cart.js
    wishlist.js
  utils/
    api.js
    price.js
    storage.js
  tests/
    ProductCard.test.jsx
    Login.test.jsx
  App.jsx
  index.css
  main.jsx
