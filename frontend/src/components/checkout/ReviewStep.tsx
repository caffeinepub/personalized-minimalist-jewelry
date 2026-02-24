import { CartItem } from '../../context/CartContext';
import { ShippingFormData } from './ShippingStep';
import { getMaterialLabel, getProductImage, formatPrice } from '../../utils/productImages';
import { Button } from '@/components/ui/button';
import { Loader2, Package } from 'lucide-react';
import { Variant_express_2_3_days_standard_5_7_days_overnight } from '../../backend';

interface ReviewStepProps {
  items: CartItem[];
  shipping: ShippingFormData;
  discountAmount: number;
  onBack: () => void;
  onPlaceOrder: () => void;
  isLoading: boolean;
}

const SHIPPING_COSTS: Record<string, number> = {
  [Variant_express_2_3_days_standard_5_7_days_overnight.standard_5_7_days]: 0,
  [Variant_express_2_3_days_standard_5_7_days_overnight.express_2_3_days]: 12,
  [Variant_express_2_3_days_standard_5_7_days_overnight.overnight]: 25,
};

const SHIPPING_LABELS: Record<string, string> = {
  [Variant_express_2_3_days_standard_5_7_days_overnight.standard_5_7_days]: 'Standard (5–7 days)',
  [Variant_express_2_3_days_standard_5_7_days_overnight.express_2_3_days]: 'Express (2–3 days)',
  [Variant_express_2_3_days_standard_5_7_days_overnight.overnight]: 'Overnight',
};

export default function ReviewStep({ items, shipping, discountAmount, onBack, onPlaceOrder, isLoading }: ReviewStepProps) {
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice * item.quantity, 0);
  const shippingCost = SHIPPING_COSTS[shipping.shippingSpeed] || 0;
  const taxEstimate = subtotal * 0.08;
  const discountValue = subtotal * (discountAmount / 100);
  const total = subtotal + shippingCost + taxEstimate - discountValue;

  const hasGiftWrap = items.some(item => item.personalization.giftWrap);

  return (
    <div className="space-y-6">
      <h2 className="font-heading text-2xl font-light text-charcoal">Review Your Order</h2>

      {/* Items */}
      <div className="space-y-3">
        {items.map(item => {
          const personalizationDetails = [
            item.personalization.engravingText && `Engraved: "${item.personalization.engravingText}"`,
            item.personalization.monogram && item.personalization.monogram.replace(/,/g, '') && `Monogram: ${item.personalization.monogram.replace(/,/g, '')}`,
            item.personalization.birthstoneColor && `Birthstone: ${item.personalization.birthstoneColor}`,
            item.personalization.chainLength && `Chain: ${item.personalization.chainLength}`,
            item.personalization.giftWrap && 'Gift wrapped',
          ].filter(Boolean);

          return (
            <div key={item.id} className="flex gap-3 p-3 bg-secondary rounded-sm">
              <img
                src={getProductImage(item.productId)}
                alt={item.title}
                className="w-14 h-14 object-cover rounded-sm shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <div>
                    <p className="font-body text-sm font-medium text-charcoal">{item.title}</p>
                    <p className="font-body text-xs text-muted-foreground">{getMaterialLabel(item.variant)} · Qty {item.quantity}</p>
                  </div>
                  <span className="font-body text-sm font-medium text-charcoal whitespace-nowrap">
                    {formatPrice(item.totalPrice * item.quantity)}
                  </span>
                </div>
                {personalizationDetails.length > 0 && (
                  <div className="mt-1 space-y-0.5">
                    {personalizationDetails.map((d, i) => (
                      <p key={i} className="font-body text-xs text-gold/80 italic">{d}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Shipping */}
      <div className="border border-border-subtle rounded-sm p-4 space-y-2">
        <div className="flex items-center gap-2 mb-3">
          <Package size={14} className="text-gold" />
          <span className="font-body text-sm font-medium text-charcoal">Shipping to</span>
        </div>
        <p className="font-body text-sm text-charcoal">{shipping.name}</p>
        <p className="font-body text-sm text-muted-foreground">{shipping.address}, {shipping.city}, {shipping.state} {shipping.zip}</p>
        <p className="font-body text-sm text-muted-foreground">{shipping.country}</p>
        <p className="font-body text-xs text-gold mt-2">{SHIPPING_LABELS[shipping.shippingSpeed]}</p>
      </div>

      {/* Totals */}
      <div className="space-y-2 pt-4 border-t border-border-subtle">
        <div className="flex justify-between font-body text-sm text-charcoal">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between font-body text-sm text-charcoal">
          <span>Shipping</span>
          <span>{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</span>
        </div>
        <div className="flex justify-between font-body text-sm text-muted-foreground">
          <span>Estimated Tax (8%)</span>
          <span>{formatPrice(taxEstimate)}</span>
        </div>
        {discountAmount > 0 && (
          <div className="flex justify-between font-body text-sm text-success">
            <span>Discount ({discountAmount}%)</span>
            <span>-{formatPrice(discountValue)}</span>
          </div>
        )}
        {hasGiftWrap && (
          <div className="flex justify-between font-body text-sm text-gold">
            <span>🎁 Gift Wrap</span>
            <span>Complimentary</span>
          </div>
        )}
        <div className="flex justify-between font-heading text-xl font-light text-charcoal pt-2 border-t border-border-subtle">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      <p className="font-body text-xs text-muted-foreground">
        By placing your order, you agree to our Terms of Service and Return Policy. Personalized items are final sale.
      </p>

      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          disabled={isLoading}
          className="flex-1 font-body text-sm border-border-subtle text-charcoal"
        >
          Back
        </Button>
        <Button
          onClick={onPlaceOrder}
          disabled={isLoading}
          className="flex-1 bg-charcoal text-warm-white hover:bg-charcoal/90 font-body text-sm tracking-wide py-3 h-auto"
        >
          {isLoading ? (
            <><Loader2 size={16} className="animate-spin mr-2" /> Placing Order...</>
          ) : (
            `Place My Order — ${formatPrice(total)}`
          )}
        </Button>
      </div>
    </div>
  );
}
