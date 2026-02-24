import { useEffect, useRef } from 'react';
import { Link } from '@tanstack/react-router';
import { X, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartLineItem from './CartLineItem';
import { formatPrice } from '../utils/productImages';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleRemove = (id: string) => {
    const item = items.find(i => i.id === id);
    removeItem(id);
    if (item) {
      toast(`${item.title} removed`, {
        description: 'Item removed from your cart.',
        action: { label: 'Undo', onClick: () => {} },
      });
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[60] bg-charcoal/30 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-md bg-warm-white shadow-xl animate-slide-in-right flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border-subtle">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-charcoal" />
            <h2 className="font-heading text-xl font-light text-charcoal">Your Cart</h2>
            {items.length > 0 && (
              <span className="font-body text-xs text-muted-foreground">({items.length} {items.length === 1 ? 'item' : 'items'})</span>
            )}
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 text-charcoal hover:text-gold transition-colors"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <ShoppingBag size={40} className="text-border-subtle mb-4" />
              <p className="font-heading text-xl font-light text-charcoal mb-2">Your cart is empty.</p>
              <p className="font-body text-sm text-muted-foreground mb-6">Start with something beautiful.</p>
              <Link to="/shop" onClick={onClose}>
                <Button variant="outline" className="font-body text-sm border-charcoal text-charcoal hover:bg-charcoal hover:text-warm-white">
                  Browse Collection
                </Button>
              </Link>
            </div>
          ) : (
            <div>
              {items.map(item => (
                <CartLineItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border-subtle px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-body text-sm text-muted-foreground">Subtotal</span>
              <span className="font-body text-base font-medium text-charcoal">{formatPrice(subtotal)}</span>
            </div>
            <p className="font-body text-xs text-muted-foreground">
              Shipping calculated at checkout · Free on orders over $75
            </p>
            <Link to="/checkout" onClick={onClose} className="block">
              <Button className="w-full bg-charcoal text-warm-white hover:bg-charcoal/90 font-body text-sm tracking-wide py-3 h-auto">
                Proceed to Checkout
              </Button>
            </Link>
            <Link to="/cart" onClick={onClose} className="block text-center">
              <span className="font-body text-xs text-muted-foreground hover:text-charcoal underline underline-offset-2 transition-colors">
                View full cart
              </span>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
