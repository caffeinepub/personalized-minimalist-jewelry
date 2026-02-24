import { Link } from '@tanstack/react-router';
import { Product, Material } from '../backend';
import { getMaterialLabel, getProductImage, formatPrice } from '../utils/productImages';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = getProductImage(product.id, product.category);
  const primaryMaterial = product.materialVariants[0] || Material.gold_fill;

  return (
    <article className="group">
      <Link to="/product/$productId" params={{ productId: product.id }} className="block">
        {/* Image */}
        <div className="relative overflow-hidden bg-secondary aspect-square rounded-sm mb-4">
          <img
            src={imageUrl}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/5 transition-colors duration-300" />
          {product.leadTimeLabel && (
            <div className="absolute top-3 left-3">
              <Badge variant="secondary" className="font-body text-[10px] tracking-wide bg-warm-white/90 text-charcoal border-0">
                Made to Order
              </Badge>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-heading text-lg font-light text-charcoal leading-tight group-hover:text-gold transition-colors">
              {product.title}
            </h3>
          </div>
          <p className="font-body text-xs text-muted-foreground tracking-wide">
            {getMaterialLabel(primaryMaterial)}
          </p>
          <div className="flex items-center justify-between pt-1">
            <span className="font-body text-sm font-medium text-charcoal">
              {formatPrice(product.price)}
            </span>
            <span className="font-body text-xs text-gold tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
              Personalize →
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
