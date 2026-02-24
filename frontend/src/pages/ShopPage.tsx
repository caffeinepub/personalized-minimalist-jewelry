import { useState, useMemo } from 'react';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { useGetProducts } from '../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import { BreadcrumbStructuredData } from '../components/StructuredData';
import { Product, Material, ProductCategory } from '../backend';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { getMaterialLabel, getCategoryLabel } from '../utils/productImages';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

interface Filters {
  categories: ProductCategory[];
  materials: Material[];
  maxPrice: number;
}

const DEFAULT_FILTERS: Filters = { categories: [], materials: [], maxPrice: 500 };

export default function ShopPage() {
  const { data: products = [], isLoading } = useGetProducts();
  const [sort, setSort] = useState<SortOption>('featured');
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [pendingFilters, setPendingFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeFilterCount =
    filters.categories.length + filters.materials.length + (filters.maxPrice < 500 ? 1 : 0);

  const filteredAndSorted = useMemo(() => {
    let result = [...products];

    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category));
    }
    if (filters.materials.length > 0) {
      result = result.filter(p =>
        p.materialVariants.some(m => filters.materials.includes(m))
      );
    }
    result = result.filter(p => Number(p.price) <= filters.maxPrice);

    switch (sort) {
      case 'price-asc': result.sort((a, b) => Number(a.price) - Number(b.price)); break;
      case 'price-desc': result.sort((a, b) => Number(b.price) - Number(a.price)); break;
      case 'newest': result.reverse(); break;
      default: break;
    }

    return result;
  }, [products, filters, sort]);

  const toggleCategory = (cat: ProductCategory, target: Filters, setTarget: (f: Filters) => void) => {
    const has = target.categories.includes(cat);
    setTarget({ ...target, categories: has ? target.categories.filter(c => c !== cat) : [...target.categories, cat] });
  };

  const toggleMaterial = (mat: Material, target: Filters, setTarget: (f: Filters) => void) => {
    const has = target.materials.includes(mat);
    setTarget({ ...target, materials: has ? target.materials.filter(m => m !== mat) : [...target.materials, mat] });
  };

  const removeFilter = (type: 'category' | 'material' | 'price', value?: string) => {
    if (type === 'category') setFilters(f => ({ ...f, categories: f.categories.filter(c => c !== value) }));
    if (type === 'material') setFilters(f => ({ ...f, materials: f.materials.filter(m => m !== value) }));
    if (type === 'price') setFilters(f => ({ ...f, maxPrice: 500 }));
  };

  const FilterPanel = ({ target, setTarget }: { target: Filters; setTarget: (f: Filters) => void }) => (
    <div className="space-y-6">
      <div>
        <h3 className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-3">Category</h3>
        <div className="space-y-2">
          {[ProductCategory.necklace, ProductCategory.ring, ProductCategory.bracelet].map(cat => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={target.categories.includes(cat)}
                onChange={() => toggleCategory(cat, target, setTarget)}
                className="w-4 h-4 rounded border-border-subtle accent-charcoal"
              />
              <span className="font-body text-sm text-charcoal group-hover:text-gold transition-colors">
                {getCategoryLabel(cat)}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-3">Material</h3>
        <div className="space-y-2">
          {[Material.gold_fill, Material.sterling_silver, Material.rose_gold_plated].map(mat => (
            <label key={mat} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={target.materials.includes(mat)}
                onChange={() => toggleMaterial(mat, target, setTarget)}
                className="w-4 h-4 rounded border-border-subtle accent-charcoal"
              />
              <span className="font-body text-sm text-charcoal group-hover:text-gold transition-colors">
                {getMaterialLabel(mat)}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-3">
          Max Price: ${target.maxPrice}
        </h3>
        <input
          type="range"
          min={50}
          max={500}
          step={10}
          value={target.maxPrice}
          onChange={e => setTarget({ ...target, maxPrice: Number(e.target.value) })}
          className="w-full accent-charcoal"
          aria-label="Maximum price filter"
        />
        <div className="flex justify-between font-body text-xs text-muted-foreground mt-1">
          <span>$50</span>
          <span>$500</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <BreadcrumbStructuredData items={[
        { name: 'Home', url: window.location.origin },
        { name: 'Shop', url: `${window.location.origin}/shop` },
      ]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <p className="font-body text-xs tracking-widest uppercase text-gold mb-2">All Jewelry</p>
          <h1 className="font-heading text-[2.5rem] text-charcoal">The Collection</h1>
        </div>

        {/* Active Filter Chips */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {filters.categories.map(cat => (
              <button
                key={cat}
                onClick={() => removeFilter('category', cat)}
                className="flex items-center gap-1.5 bg-secondary border border-border-subtle rounded-full px-3 py-1 font-body text-xs text-charcoal hover:border-gold/40 transition-colors"
              >
                {getCategoryLabel(cat)} <X size={12} />
              </button>
            ))}
            {filters.materials.map(mat => (
              <button
                key={mat}
                onClick={() => removeFilter('material', mat)}
                className="flex items-center gap-1.5 bg-secondary border border-border-subtle rounded-full px-3 py-1 font-body text-xs text-charcoal hover:border-gold/40 transition-colors"
              >
                {getMaterialLabel(mat)} <X size={12} />
              </button>
            ))}
            {filters.maxPrice < 500 && (
              <button
                onClick={() => removeFilter('price')}
                className="flex items-center gap-1.5 bg-secondary border border-border-subtle rounded-full px-3 py-1 font-body text-xs text-charcoal hover:border-gold/40 transition-colors"
              >
                Under ${filters.maxPrice} <X size={12} />
              </button>
            )}
            <button
              onClick={() => setFilters(DEFAULT_FILTERS)}
              className="font-body text-xs text-muted-foreground hover:text-error transition-colors underline underline-offset-2"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24">
              <h2 className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-6">Filter</h2>
              <FilterPanel target={filters} setTarget={setFilters} />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6">
              <p className="font-body text-sm text-muted-foreground">
                {isLoading ? '...' : `${filteredAndSorted.length} piece${filteredAndSorted.length !== 1 ? 's' : ''}`}
              </p>
              <div className="flex items-center gap-3">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => { setPendingFilters(filters); setMobileFiltersOpen(true); }}
                  className="lg:hidden flex items-center gap-1.5 font-body text-sm text-charcoal border border-border-subtle rounded px-3 py-1.5 hover:border-gold/40 transition-colors"
                >
                  <SlidersHorizontal size={14} />
                  Filter {activeFilterCount > 0 && `(${activeFilterCount})`}
                </button>

                {/* Sort */}
                <div className="relative">
                  <select
                    value={sort}
                    onChange={e => setSort(e.target.value as SortOption)}
                    className="appearance-none font-body text-sm text-charcoal border border-border-subtle rounded px-3 py-1.5 pr-8 focus:outline-none focus:border-gold bg-warm-white cursor-pointer"
                    aria-label="Sort products"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="newest">Newest</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="aspect-square rounded-sm" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                ))}
              </div>
            ) : filteredAndSorted.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-heading text-2xl font-light text-charcoal mb-3">No pieces found.</p>
                <p className="font-body text-sm text-muted-foreground mb-6">Try adjusting your filters.</p>
                <Button
                  variant="outline"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="font-body text-sm border-charcoal text-charcoal"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {filteredAndSorted.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <SheetContent side="bottom" className="h-[80vh] bg-warm-white rounded-t-xl">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-heading text-xl font-light text-charcoal">Filter</SheetTitle>
          </SheetHeader>
          <div className="overflow-y-auto flex-1 pb-4">
            <FilterPanel target={pendingFilters} setTarget={setPendingFilters} />
          </div>
          <SheetFooter className="flex gap-3 pt-4 border-t border-border-subtle">
            <Button
              variant="outline"
              onClick={() => { setPendingFilters(DEFAULT_FILTERS); }}
              className="flex-1 font-body text-sm border-border-subtle text-charcoal"
            >
              Clear
            </Button>
            <Button
              onClick={() => { setFilters(pendingFilters); setMobileFiltersOpen(false); }}
              className="flex-1 bg-charcoal text-warm-white font-body text-sm"
            >
              Apply Filters
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
