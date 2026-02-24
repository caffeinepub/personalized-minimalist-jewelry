import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { Clock, RotateCcw, Minus, Plus, Loader2, ChevronRight } from 'lucide-react';
import { useGetProduct } from '../hooks/useQueries';
import { useCart } from '../context/CartContext';
import ImageGallery from '../components/ImageGallery';
import PersonalizationWidget, { PersonalizationValues } from '../components/PersonalizationWidget';
import { ProductStructuredData, BreadcrumbStructuredData } from '../components/StructuredData';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Material, ProductCategory } from '../backend';
import { getMaterialLabel, getProductImage, formatPrice } from '../utils/productImages';
import { toast } from 'sonner';

const DEFAULT_PERSONALIZATION: PersonalizationValues = {
  engravingText: '',
  fontChoice: 'serif',
  caseOption: 'as-typed',
  monogram: ['', '', ''],
  birthstoneColor: '',
  chainLength: '',
  giftWrap: false,
  giftMessage: '',
  surcharge: 0,
};

export default function ProductDetailPage() {
  const { productId } = useParams({ from: '/product/$productId' });
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useGetProduct(productId);
  const { addItem } = useCart();

  const [selectedVariant, setSelectedVariant] = useState<Material | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [personalization, setPersonalization] = useState<PersonalizationValues>(DEFAULT_PERSONALIZATION);

  const activeVariant = selectedVariant || (product?.materialVariants[0] ?? null);

  const inventoryMap = new Map(product?.inventoryPerVariant?.map(([m, n]) => [m, Number(n)]) ?? []);
  const currentInventory = activeVariant ? (inventoryMap.get(activeVariant) ?? 0) : 0;
  const isOutOfStock = currentInventory === 0;

  const basePrice = product ? Number(product.price) : 0;
  const totalPrice = basePrice + personalization.surcharge;

  const productImages = product
    ? [getProductImage(product.id, product.category), '/assets/generated/collection-flatlay.dim_1200x800.jpg']
    : [];

  const personalizationSummary = [
    personalization.engravingText && `"${personalization.engravingText}"`,
    personalization.birthstoneColor && personalization.birthstoneColor,
    personalization.chainLength && personalization.chainLength,
  ].filter(Boolean).join(', ');

  const handleAddToCart = () => {
    if (!product || !activeVariant) return;
    addItem({
      productId: product.id,
      title: product.title,
      price: basePrice,
      totalPrice,
      variant: activeVariant,
      quantity,
      image: getProductImage(product.id, product.category),
      personalization: {
        engravingText: personalization.engravingText || undefined,
        fontChoice: personalization.fontChoice || undefined,
        caseOption: personalization.caseOption || undefined,
        monogram: personalization.monogram.join('') || undefined,
        birthstoneColor: personalization.birthstoneColor || undefined,
        chainLength: personalization.chainLength || undefined,
        giftWrap: personalization.giftWrap,
        giftMessage: personalization.giftMessage || undefined,
      },
      personalizationSurcharge: personalization.surcharge,
    });
    toast.success(`${product.title} added to cart`, {
      description: personalizationSummary ? `Personalized: ${personalizationSummary}` : 'Ready to checkout',
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Skeleton className="aspect-square rounded-sm" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="font-heading text-2xl font-light text-charcoal mb-4">Product not found.</p>
        <button onClick={() => navigate({ to: '/shop' })} className="font-body text-sm text-gold underline">
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <>
      <ProductStructuredData
        name={product.title}
        description={product.description}
        price={basePrice}
        sku={product.id}
        image={getProductImage(product.id, product.category)}
      />
      <BreadcrumbStructuredData items={[
        { name: 'Home', url: window.location.origin },
        { name: 'Shop', url: `${window.location.origin}/shop` },
        { name: product.title, url: window.location.href },
      ]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 font-body text-xs text-muted-foreground mb-8" aria-label="Breadcrumb">
          <button onClick={() => navigate({ to: '/' })} className="hover:text-gold transition-colors">Home</button>
          <ChevronRight size={12} />
          <button onClick={() => navigate({ to: '/shop' })} className="hover:text-gold transition-colors">Shop</button>
          <ChevronRight size={12} />
          <span className="text-charcoal">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Image Gallery */}
          <div>
            <ImageGallery
              images={productImages}
              alt={product.title}
              personalizationSummary={personalizationSummary}
            />
          </div>

          {/* Right: Product Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="font-body text-[10px] tracking-widest uppercase mb-3">
                {product.category}
              </Badge>
              <h1 className="font-heading text-[2rem] font-light text-charcoal leading-tight mb-2">
                {product.title}
              </h1>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Price */}
            <div className="space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-2xl text-charcoal">{formatPrice(totalPrice)}</span>
                {personalization.surcharge > 0 && (
                  <span className="font-body text-xs text-muted-foreground">
                    ({formatPrice(basePrice)} + {formatPrice(personalization.surcharge)} personalization)
                  </span>
                )}
              </div>
            </div>

            {/* Material Variants */}
            <div className="space-y-2">
              <label className="font-body text-sm font-medium text-charcoal block">
                Material: <span className="font-normal text-muted-foreground">{activeVariant ? getMaterialLabel(activeVariant) : ''}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.materialVariants.map(mat => {
                  const inv = inventoryMap.get(mat) ?? 0;
                  const isSelected = mat === activeVariant;
                  return (
                    <button
                      key={mat}
                      onClick={() => setSelectedVariant(mat)}
                      disabled={inv === 0}
                      className={`border rounded px-4 py-2 font-body text-sm transition-all ${
                        isSelected
                          ? 'border-gold bg-gold/10 text-charcoal font-medium'
                          : inv === 0
                          ? 'border-border-subtle text-muted-foreground opacity-40 cursor-not-allowed line-through'
                          : 'border-border-subtle text-charcoal hover:border-gold/50'
                      }`}
                      aria-pressed={isSelected}
                      aria-label={`${getMaterialLabel(mat)}${inv === 0 ? ' — out of stock' : ''}`}
                    >
                      {getMaterialLabel(mat)}
                    </button>
                  );
                })}
              </div>
              {isOutOfStock && (
                <p className="font-body text-xs text-error">This variant is currently out of stock.</p>
              )}
            </div>

            {/* Personalization Widget */}
            {(product.personalizationOptions.engravingText ||
              product.personalizationOptions.monogram ||
              product.personalizationOptions.birthstone ||
              product.personalizationOptions.chainLength) && (
              <div className="border border-border-subtle rounded-sm p-4 bg-secondary/50">
                <h2 className="font-body text-sm font-medium text-charcoal mb-4 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-gold/20 text-gold text-xs flex items-center justify-center font-medium">✦</span>
                  Personalize Your Piece
                </h2>
                <PersonalizationWidget
                  category={product.category}
                  options={product.personalizationOptions}
                  values={personalization}
                  onChange={setPersonalization}
                />
              </div>
            )}

            {/* Quantity */}
            <div className="space-y-2">
              <label className="font-body text-sm font-medium text-charcoal block">Quantity</label>
              <div className="flex items-center gap-3 border border-border-subtle rounded w-fit">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-2.5 text-charcoal hover:text-gold transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="font-body text-sm w-8 text-center text-charcoal">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-2.5 text-charcoal hover:text-gold transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`w-full py-4 font-body text-sm tracking-widest uppercase transition-colors ${
                isOutOfStock
                  ? 'bg-border-subtle text-muted-foreground cursor-not-allowed'
                  : 'bg-charcoal text-warm-white hover:bg-charcoal/90'
              }`}
              aria-disabled={isOutOfStock}
            >
              {isOutOfStock ? 'Out of Stock' : `Add to Cart — ${formatPrice(totalPrice * quantity)}`}
            </button>

            {/* Lead Time & Returns */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock size={14} className="text-gold shrink-0" />
                <span className="font-body text-xs">Made to order — ships in 5–7 business days</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <RotateCcw size={14} className="text-gold shrink-0" />
                <span className="font-body text-xs">Personalized items are final sale</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mt-16 border-t border-border-subtle pt-12">
          <Tabs defaultValue="details">
            <TabsList className="bg-transparent border-b border-border-subtle w-full justify-start rounded-none h-auto p-0 gap-8 mb-8">
              {['details', 'care', 'shipping'].map(tab => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="font-body text-sm pb-3 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-charcoal data-[state=active]:text-charcoal data-[state=active]:bg-transparent text-muted-foreground capitalize"
                >
                  {tab === 'care' ? 'Care Instructions' : tab === 'shipping' ? 'Shipping & Returns' : 'Details'}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value="details" className="font-body text-sm text-muted-foreground leading-relaxed space-y-3 max-w-2xl">
              <p>Each piece is handcrafted to order using ethically sourced materials. Our artisans take care with every detail — from the weight of the chain to the depth of the engraving.</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Available in 18K gold-fill, sterling silver, and rose gold-plated</li>
                <li>Nickel-free and hypoallergenic</li>
                <li>Personalization engraved by hand</li>
                <li>Arrives in our signature gift box</li>
              </ul>
            </TabsContent>
            <TabsContent value="care" className="font-body text-sm text-muted-foreground leading-relaxed space-y-3 max-w-2xl">
              <p>To keep your piece looking its best:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Store in the provided pouch or box when not wearing</li>
                <li>Avoid contact with perfume, lotions, and chlorine</li>
                <li>Clean gently with a soft, dry cloth</li>
                <li>Remove before swimming, bathing, or exercising</li>
              </ul>
            </TabsContent>
            <TabsContent value="shipping" className="font-body text-sm text-muted-foreground leading-relaxed space-y-3 max-w-2xl">
              <p><strong className="text-charcoal">Shipping:</strong> All orders ship within 5–7 business days. Express and overnight options available at checkout.</p>
              <p><strong className="text-charcoal">Returns:</strong> Personalized items are final sale and cannot be returned or exchanged. Non-personalized items may be returned within 14 days of delivery in original condition.</p>
              <p><strong className="text-charcoal">International:</strong> We ship worldwide. Customs duties and taxes are the responsibility of the recipient.</p>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}
