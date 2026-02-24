# Specification

## Summary
**Goal:** Seed the product catalog with 9 sample jewelry pieces across all three categories and ensure each product displays an image on the Shop page and product detail pages.

**Planned changes:**
- Add a backend seed function that inserts 9 sample products (3 necklaces, 3 rings, 3 bracelets) with titles, descriptions, prices, material variants with inventory counts, personalization options (engraving, monogram, birthstone, chain length), and a lead time label
- Make the seed function idempotent so repeated calls do not create duplicates
- Update the frontend product image mapping utility to include image paths for all 9 seeded products, with category-level placeholder fallbacks for any product without a specific image asset

**User-visible outcome:** All 9 sample products appear on the Shop page and individual product detail pages, each showing an image (or category placeholder), with no broken image icons.
