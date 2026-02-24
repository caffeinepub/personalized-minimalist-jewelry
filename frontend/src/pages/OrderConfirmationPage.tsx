import { useParams, useNavigate } from '@tanstack/react-router';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import { useGetOrder } from '../hooks/useQueries';
import { getMaterialLabel, getProductImage, formatPrice } from '../utils/productImages';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

export default function OrderConfirmationPage() {
  const { orderId } = useParams({ from: '/order-confirmation/$orderId' });
  const navigate = useNavigate();
  const { data: order, isLoading } = useGetOrder(orderId);

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);
  const deliveryStr = estimatedDelivery.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
      {/* Success Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center">
          <CheckCircle size={32} className="text-success" />
        </div>
      </div>

      <p className="font-body text-xs tracking-widest uppercase text-gold mb-3">Order Confirmed</p>
      <h1 className="font-heading text-[2.5rem] font-light text-charcoal mb-3">Thank you.</h1>
      <p className="font-body text-sm text-muted-foreground mb-2">
        Your order has been received and is being crafted with care.
      </p>
      <p className="font-body text-sm font-medium text-charcoal mb-8">
        Order #{orderId}
      </p>

      {/* Delivery Estimate */}
      <div className="bg-secondary rounded-sm p-4 mb-8 flex items-center justify-center gap-3">
        <Package size={18} className="text-gold" />
        <div className="text-left">
          <p className="font-body text-xs text-muted-foreground">Estimated delivery</p>
          <p className="font-body text-sm font-medium text-charcoal">{deliveryStr}</p>
        </div>
      </div>

      {/* Order Summary */}
      {isLoading ? (
        <div className="space-y-3 mb-8">
          {[...Array(2)].map((_, i) => <Skeleton key={i} className="h-16 w-full rounded-sm" />)}
        </div>
      ) : order ? (
        <div className="text-left border border-border-subtle rounded-sm divide-y divide-border-subtle mb-8">
          {order.lineItems.map((item, i) => {
            const personalizationDetails = [
              item.engravingText && `Engraved: "${item.engravingText}"`,
              item.monogram && `Monogram: ${item.monogram}`,
              item.birthstoneColor && `Birthstone: ${item.birthstoneColor}`,
              item.chainLength && `Chain: ${item.chainLength}`,
              item.giftWrap && 'Gift wrapped',
            ].filter(Boolean);

            return (
              <div key={i} className="flex gap-3 p-4">
                <img
                  src={getProductImage(item.productId)}
                  alt={item.productId}
                  className="w-14 h-14 object-cover rounded-sm shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-2">
                    <div>
                      <p className="font-body text-sm font-medium text-charcoal">{item.productId}</p>
                      <p className="font-body text-xs text-muted-foreground">{getMaterialLabel(item.variant)} · Qty {Number(item.quantity)}</p>
                    </div>
                    <span className="font-body text-sm font-medium text-charcoal whitespace-nowrap">
                      {formatPrice(Number(item.unitPrice) / 100 * Number(item.quantity))}
                    </span>
                  </div>
                  {personalizationDetails.length > 0 && (
                    <div className="mt-1 space-y-0.5">
                      {personalizationDetails.map((d, j) => (
                        <p key={j} className="font-body text-xs text-gold/80 italic">{d}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      <div className="space-y-3">
        <Button
          onClick={() => navigate({ to: '/shop' })}
          className="w-full bg-charcoal text-warm-white hover:bg-charcoal/90 font-body text-sm tracking-wide py-3 h-auto flex items-center justify-center gap-2"
        >
          Continue Shopping <ArrowRight size={14} />
        </Button>
        <p className="font-body text-xs text-muted-foreground">
          A confirmation will be sent to {order?.shipping.email || 'your email address'}.
        </p>
      </div>
    </div>
  );
}
