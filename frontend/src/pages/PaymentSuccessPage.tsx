import { useNavigate } from '@tanstack/react-router';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PaymentSuccessPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center">
          <CheckCircle size={32} className="text-success" />
        </div>
      </div>
      <p className="font-body text-xs tracking-widest uppercase text-gold mb-3">Payment Successful</p>
      <h1 className="font-heading text-[2.5rem] font-light text-charcoal mb-4">Thank you!</h1>
      <p className="font-body text-sm text-muted-foreground mb-8 leading-relaxed">
        Your payment was processed successfully. Your order is now being crafted with care and will ship within 5–7 business days.
      </p>
      <Button
        onClick={() => navigate({ to: '/shop' })}
        className="bg-charcoal text-warm-white hover:bg-charcoal/90 font-body text-sm tracking-wide px-8 py-3 h-auto flex items-center gap-2 mx-auto"
      >
        Continue Shopping <ArrowRight size={14} />
      </Button>
    </div>
  );
}
