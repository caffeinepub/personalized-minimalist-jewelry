import { Material, ProductCategory } from '../backend';

// Category-level placeholder images for graceful fallback
const CATEGORY_PLACEHOLDERS: Record<ProductCategory, string> = {
  [ProductCategory.necklace]: '/assets/generated/product-necklace-layered-choker.dim_800x800.png',
  [ProductCategory.ring]: '/assets/generated/product-ring-open-circle.dim_800x800.png',
  [ProductCategory.bracelet]: '/assets/generated/product-bracelet-charm-chain.dim_800x800.png',
};

// Specific product image mappings for all 9 seeded sample products
const PRODUCT_IMAGE_MAP: Record<string, string> = {
  // Necklaces
  'n1': '/assets/generated/product-necklace-initial-tag.dim_800x800.png',
  'n2': '/assets/generated/product-necklace-bar-nameplate.dim_800x800.png',
  'n3': '/assets/generated/product-necklace-layered-choker.dim_800x800.png',
  // Rings
  'r1': '/assets/generated/product-ring-stacking-engraving.dim_800x800.png',
  'r2': '/assets/generated/product-ring-signet-band.dim_800x800.png',
  'r3': '/assets/generated/product-ring-open-circle.dim_800x800.png',
  // Bracelets
  'b1': '/assets/generated/product-bracelet-birthstone-bar.dim_800x800.png',
  'b2': '/assets/generated/product-bracelet-charm-chain.dim_800x800.png',
  'b3': '/assets/generated/product-bracelet-engraved-cuff.dim_800x800.png',
};

export function getProductImage(productId: string, category?: ProductCategory): string {
  // Return specific product image if mapped
  if (PRODUCT_IMAGE_MAP[productId]) return PRODUCT_IMAGE_MAP[productId];

  // Fallback to category-level placeholder
  if (category && CATEGORY_PLACEHOLDERS[category]) return CATEGORY_PLACEHOLDERS[category];

  // Final fallback
  return '/assets/generated/hero-jewelry.dim_1440x900.jpg';
}

export function getCategoryPlaceholder(category: ProductCategory): string {
  return CATEGORY_PLACEHOLDERS[category] ?? '/assets/generated/hero-jewelry.dim_1440x900.jpg';
}

export function getMaterialLabel(material: Material): string {
  switch (material) {
    case Material.gold_fill: return '18K Gold-Fill';
    case Material.sterling_silver: return 'Sterling Silver';
    case Material.rose_gold_plated: return 'Rose Gold-Plated';
    default: return material;
  }
}

export function getCategoryLabel(category: ProductCategory): string {
  switch (category) {
    case ProductCategory.necklace: return 'Necklace';
    case ProductCategory.ring: return 'Ring';
    case ProductCategory.bracelet: return 'Bracelet';
    default: return category;
  }
}

export function formatPrice(cents: number | bigint): string {
  const amount = typeof cents === 'bigint' ? Number(cents) : cents;
  return `$${amount.toFixed(2)}`;
}
