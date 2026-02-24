import { Link, useNavigate } from '@tanstack/react-router';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartLineItem from '../components/CartLineItem';
import { formatPrice } from '../utils/productImages';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const navigate = useNavigate();

  const handleRemove = (id: string) => {
    const item = items.find(i => i.id === id);
    removeItem(id);
    if (item) {
      toast(`${item.title} removed`, { description: 'Item removed from your cart.' });
    }
  };

  const shippingNote = subtotal >= 75 ? 'Free shipping applied!' : `Add ${formatPrice(75 - subtotal)} more for free shipping`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading text-[2.5rem] font-light text-charcoal mb-8">Your Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-24">
          <ShoppingBag size={48} className="text-border-subtle mx-auto mb-6" />
          <p className="font-heading text-2xl font-light text-charcoal mb-3">Your cart is empty.</p>
          <p className="font-body text-sm text-muted-foreground mb-8">Start with something beautiful.</p>
          <Link to="/shop">
            <Button className="bg-charcoal text-warm-white hover:bg-charcoal/90 font-body text-sm tracking-wide px-8">
              Browse Collection
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Line Items */}
          <div className="lg:col-span-2">
            <div className="border-t border-border-subtle">
              {items.map(item => (
                <CartLineItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-secondary rounded-sm p-6 sticky top-24 space-y-4">
              <h2 className="font-heading text-xl font-light text-charcoal">Order Summary</h2>

              <div className="space-y-2 pt-2 border-t border-border-subtle">
                <div className="flex justify-between font-body text-sm text-charcoal">
                  <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between font-body text-sm text-muted-foreground">
                  <span>Shipping</span>
                  <span>{subtotal >= 75 ? 'Free' : 'Calculated at checkout'}</span>
                </div>
              </div>

              <p className={`font-body text-xs ${subtotal >= 75 ? 'text-success' : 'text-muted-foreground'}`}>
                {shippingNote}
              </p>

              <div className="pt-2 border-t border-border-subtle">
                <div className="flex justify-between font-heading text-xl font-light text-charcoal mb-4">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <Button
                  onClick={() => navigate({ to: '/checkout' })}
                  className="w-full bg-charcoal text-warm-white hover:bg-charcoal/90 font-body text-sm tracking-wide py-3 h-auto flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight size={14} />
                </Button>
              </div>

              <p className="font-body text-xs text-muted-foreground text-center">
                Personalized items are final sale
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
