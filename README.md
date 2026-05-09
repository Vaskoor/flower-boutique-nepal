# Flower Boutique Nepal

An online flower shop for Kathmandu: catalog with search and product pages,
cart, checkout, order tracking, wishlist, blog, FAQ and festival collections.

## Storefront

- Next.js App Router pages: shop, product detail, cart, checkout, thank-you,
  order tracking, wishlist, account, blog, FAQ, contact
- API routes for products and orders

## Festival operations (this release)

- **Festival calendar** (`lib/festival.ts`) — Dashain, Tihar, Teej, Mata
  Tirtha Aunsi and Lhosar windows with delivery-order cutoffs and
  best-seller recommendations; a demand banner for the storefront
- **Reviews API** (`app/api/reviews/route.ts`) — purchase-verified review
  intake with rating validation and aggregation endpoint

## Running

```bash
npm install
npm run dev
```

## License

MIT — see [LICENSE](LICENSE).
