import { Link } from '@tanstack/react-router';
import { ArrowRight, Shield, Truck, RefreshCw, Star } from 'lucide-react';
import { useEffect } from 'react';
import { useGetProducts, useSeedProducts } from '../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import { OrganizationStructuredData } from '../components/StructuredData';
import { Skeleton } from '@/components/ui/skeleton';

const TESTIMONIALS = [
  { name: 'Sarah M.', text: 'The engraving is so delicate and precise. I wear it every day.', rating: 5 },
  { name: 'Emma L.', text: 'Ordered as a gift — the packaging alone made her cry. Stunning quality.', rating: 5 },
  { name: 'Priya K.', text: 'Finally found jewelry that feels personal without being loud. Perfect.', rating: 5 },
];

export default function HomePage() {
  const { data: products, isLoading } = useGetProducts();
  const seedProducts = useSeedProducts();

  useEffect(() => {
    if (!isLoading && products && products.length === 0) {
      seedProducts.mutate();
    }
  }, [isLoading, products]);

  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <>
      <OrganizationStructuredData />

      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-jewelry.dim_1440x900.jpg"
            alt="Delicate gold initial tag necklace on ivory linen"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/40" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-warm-white/70 mb-6">
            Handcrafted · Personalized · Yours
          </p>
          <h1 className="font-heading text-[3.5rem] leading-none text-warm-white mb-6">
            Wear Your Story.
          </h1>
          <p className="font-body text-base text-warm-white/80 mb-10 leading-relaxed max-w-md mx-auto">
            Handcrafted minimalist jewelry, made just for you. Each piece engraved, chosen, and cherished.
          </p>
          <Link to="/shop">
            <button className="bg-warm-white text-charcoal font-body text-sm tracking-widest uppercase px-10 py-4 hover:bg-gold hover:text-warm-white transition-colors duration-300">
              Shop the Collection
            </button>
          </Link>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="bg-warm-white border-y border-border-subtle py-5">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: <Truck size={16} />, text: 'Free shipping over $75' },
              { icon: <Star size={16} />, text: 'Made to order' },
              { icon: <Shield size={16} />, text: 'Secure checkout' },
              { icon: <RefreshCw size={16} />, text: '14-day returns' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-center gap-2 text-charcoal">
                <span className="text-gold">{item.icon}</span>
                <span className="font-body text-xs tracking-wide">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Quick Nav */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="font-heading text-[2rem] text-charcoal text-center mb-10">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Necklaces', image: '/assets/generated/hero-jewelry.dim_1440x900.jpg', category: 'necklace' },
            { label: 'Rings', image: '/assets/generated/ring-engraving.dim_800x800.jpg', category: 'ring' },
            { label: 'Bracelets', image: '/assets/generated/bracelet-birthstone.dim_800x800.jpg', category: 'bracelet' },
          ].map(cat => (
            <Link key={cat.category} to="/shop" className="group block relative overflow-hidden aspect-[4/5] rounded-sm">
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/30 transition-colors" />
              <div className="absolute bottom-6 left-6">
                <h3 className="font-heading text-2xl font-light text-warm-white">{cat.label}</h3>
                <span className="font-body text-xs text-warm-white/70 flex items-center gap-1 mt-1">
                  Explore <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-body text-xs tracking-widest uppercase text-gold mb-2">Our Collection</p>
            <h2 className="font-heading text-[2rem] text-charcoal">Featured Pieces</h2>
          </div>
          <Link to="/shop" className="font-body text-sm text-charcoal hover:text-gold transition-colors flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square rounded-sm" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <p className="font-body text-xs tracking-widest uppercase text-gold mb-4">Our Story</p>
            <h2 className="font-heading text-[2rem] text-charcoal mb-6 leading-tight">
              Made by hand,<br />worn with meaning.
            </h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
              Every piece in our collection begins as a sketch and ends as something you'll wear for years. We believe jewelry should feel like a second skin — quiet, personal, and entirely yours.
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8">
              We work with ethically sourced metals and stones, crafting each piece to order so nothing goes to waste. When you personalize with us, you're not just buying jewelry — you're commissioning a small work of art.
            </p>
            <Link to="/about">
              <button className="border border-charcoal text-charcoal font-body text-sm tracking-widest uppercase px-8 py-3 hover:bg-charcoal hover:text-warm-white transition-colors duration-300">
                Our Story
              </button>
            </Link>
          </div>
          <div className="order-1 md:order-2">
            <img
              src="/assets/generated/brand-story.dim_1200x600.jpg"
              alt="Jewelry displayed on neutral fabric, editorial lifestyle mood"
              className="w-full rounded-sm shadow-card"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-body text-xs tracking-widest uppercase text-gold mb-2">What Our Customers Say</p>
          <h2 className="font-heading text-[2rem] text-charcoal">Worn with love.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="text-center px-4">
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={14} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="font-heading text-lg font-light text-charcoal italic mb-4 leading-relaxed">
                "{t.text}"
              </p>
              <p className="font-body text-xs text-muted-foreground tracking-wide">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
