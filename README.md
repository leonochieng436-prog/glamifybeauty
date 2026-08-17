# Glamify Beauty — Ecommerce Storefront

Next.js 15 + TypeScript + Tailwind CSS storefront for **Glamify Beauty**, styled in the
black / white / soft-pink / rose-gold "Luxury Minimal" theme, with M-Pesa STK Push and
WhatsApp checkout.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Pages included

Home, Shop (with filters), Categories, Product Details, Cart, Checkout, Order Success,
About, Contact, FAQ, Wishlist, Blog, Privacy Policy, Terms & Conditions.

## Checkout

Two payment paths, chosen on the checkout page:

- **M-Pesa STK Push** — `app/api/mpesa/stkpush/route.ts` calls the real Safaricom Daraja
  API. Until you add credentials it automatically runs in **demo mode** (simulates a
  successful push so you can test the full flow). To go live, copy `.env.example` to
  `.env.local` and fill in:
  ```
  MPESA_CONSUMER_KEY=
  MPESA_CONSUMER_SECRET=
  MPESA_SHORTCODE=
  MPESA_PASSKEY=
  MPESA_CALLBACK_URL=https://yourdomain.com/api/mpesa/stkpush/callback
  MPESA_ENV=sandbox   # switch to "production" when ready
  ```
  Get these from the [Safaricom Daraja portal](https://developer.safaricom.co.ke/).
  `MPESA_CALLBACK_URL` must be a public HTTPS URL Safaricom can reach — a local
  `localhost` address will not work, so use a tunnel (e.g. ngrok) while testing, or your
  real deployed domain in production.

- **WhatsApp checkout** — builds a formatted order message client-side and opens
  `wa.me`. Replace the placeholder number in `app/checkout/page.tsx`
  (`https://wa.me/254700000000`) with the real Glamify Beauty WhatsApp business number.

## What's mocked vs. real

- Products, brands, and reviews live in `lib/data.ts` as static sample data — swap this
  for calls to your own backend/CMS when ready. The component structure (`ProductCard`,
  `ProductTabs`, etc.) is already built to take that data as props, so this is a
  drop-in swap.
- Cart and wishlist state live in React context (`lib/cart-context.tsx`) for this demo,
  so they reset on page reload. For persistence across visits, connect this to a
  database-backed cart tied to a customer session.
- Product images are pulled from Unsplash for placeholder purposes — replace with your
  own product photography before launch.

## Stack

Next.js 15 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion,
React Hook Form + Zod, Lucide icons.
