import { Minus, Plus, X } from 'lucide-react';
import { CartItem } from '../context/CartContext';
import { getMaterialLabel, getProductImage, formatPrice } from '../utils/productImages';

interface CartLineItemProps {
  item: CartItem;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
}

export default function CartLineItem({ item, onUpdateQuantity, onRemove }: CartLineItemProps) {
  const imageUrl = getProductImage(item.productId);

  const personalizationDetails = [
    item.personalization.engravingText && `Engraved: "${item.personalization.engravingText}"`,
    item.personalization.monogram && item.personalization.monogram.replace(/,/g, '') && `Monogram: ${item.personalization.monogram.replace(/,/g, '')}`,
    item.personalization.birthstoneColor && `Birthstone: ${item.personalization.birthstoneColor}`,
    item.personalization.chainLength && `Chain: ${item.personalization.chainLength}`,
    item.personalization.giftWrap && 'Gift wrapped',
  ].filter(Boolean);

  return (
    <div className="flex gap-3 py-4 border-b border-border-subtle last:border-0">
      <div className="w-16 h-16 shrink-0 rounded-sm overflow-hidden bg-secondary">
        <img src={imageUrl} alt={item.title} className="w-full h-full object-cover" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-body text-sm font-medium text-charcoal leading-tight">{item.title}</h4>
            <p className="font-body text-xs text-muted-foreground mt-0.5">{getMaterialLabel(item.variant)}</p>
          </div>
          <button
            onClick={() => onRemove(item.id)}
            className="text-muted-foreground hover:text-error transition-colors shrink-0 p-0.5"
            aria-label={`Remove ${item.title} from cart`}
          >
            <X size={14} />
          </button>
        </div>

        {personalizationDetails.length > 0 && (
          <div className="mt-1.5 space-y-0.5">
            {personalizationDetails.map((detail, i) => (
              <p key={i} className="font-body text-xs text-gold/80 italic">{detail}</p>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2 border border-border-subtle rounded">
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              className="p-1.5 text-charcoal hover:text-gold transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus size={12} />
            </button>
            <span className="font-body text-sm w-6 text-center text-charcoal">{item.quantity}</span>
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="p-1.5 text-charcoal hover:text-gold transition-colors"
              aria-label="Increase quantity"
            >
              <Plus size={12} />
            </button>
          </div>
          <span className="font-body text-sm font-medium text-charcoal">
            {formatPrice(item.totalPrice * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
