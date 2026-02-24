interface ProductSchemaProps {
  name: string;
  description: string;
  price: number;
  sku: string;
  image: string;
  availability?: string;
  ratingValue?: number;
  reviewCount?: number;
}

export function ProductStructuredData({
  name, description, price, sku, image, availability = 'InStock', ratingValue = 4.8, reviewCount = 124
}: ProductSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    sku,
    brand: { '@type': 'Brand', name: 'Lumière' },
    image,
    offers: {
      '@type': 'Offer',
      price: price.toFixed(2),
      priceCurrency: 'USD',
      availability: `https://schema.org/${availability}`,
      seller: { '@type': 'Organization', name: 'Lumière' },
      url: typeof window !== 'undefined' ? window.location.href : '',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue,
      reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OrganizationStructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Lumière',
    description: 'Handcrafted minimalist jewelry, made just for you.',
    url: typeof window !== 'undefined' ? window.location.origin : '',
    logo: '/assets/generated/logo-lumiere.dim_320x80.png',
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbStructuredData({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
