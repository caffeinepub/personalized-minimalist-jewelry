import { useNavigate } from '@tanstack/react-router';
import { XCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PaymentFailurePage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center">
          <XCircle size={32} className="text-error" />
        </div>
      </div>
      <p className="font-body text-xs tracking-widest uppercase text-error mb-3">Payment Failed</p>
      <h1 className="font-heading text-[2.5rem] font-light text-charcoal mb-4">Something went wrong.</h1>
      <p className="font-body text-sm text-muted-foreground mb-8 leading-relaxed">
        Your payment could not be processed. No charges were made. Please check your payment details and try again.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button
          onClick={() => navigate({ to: '/checkout' })}
          className="bg-charcoal text-warm-white hover:bg-charcoal/90 font-body text-sm tracking-wide px-8 py-3 h-auto"
        >
          Try Again
        </Button>
        <Button
          variant="outline"
          onClick={() => navigate({ to: '/shop' })}
          className="border-charcoal text-charcoal font-body text-sm px-8 py-3 h-auto flex items-center gap-2"
        >
          <ArrowLeft size={14} /> Back to Shop
        </Button>
      </div>
    </div>
  );
}
