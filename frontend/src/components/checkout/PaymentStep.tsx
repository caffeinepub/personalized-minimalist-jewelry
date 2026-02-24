import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreditCard, Smartphone, Tag, CheckCircle, AlertCircle } from 'lucide-react';

interface PaymentStepProps {
  onNext: () => void;
  onBack: () => void;
  discountCode: string;
  onDiscountChange: (code: string) => void;
  discountAmount: number;
  onDiscountApply: (amount: number) => void;
}

const VALID_CODES: Record<string, number> = {
  'LUMIERE10': 10,
  'WELCOME15': 15,
  'GIFT20': 20,
};

export default function PaymentStep({ onNext, onBack, discountCode, onDiscountChange, discountAmount, onDiscountApply }: PaymentStepProps) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardName, setCardName] = useState('');
  const [discountError, setDiscountError] = useState('');
  const [discountSuccess, setDiscountSuccess] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 2) return digits.slice(0, 2) + '/' + digits.slice(2);
    return digits;
  };

  const applyDiscount = () => {
    const code = discountCode.trim().toUpperCase();
    if (VALID_CODES[code]) {
      onDiscountApply(VALID_CODES[code]);
      setDiscountSuccess(`${VALID_CODES[code]}% discount applied!`);
      setDiscountError('');
    } else {
      setDiscountError('Invalid discount code. Please try again.');
      setDiscountSuccess('');
      onDiscountApply(0);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!cardName.trim()) newErrors.cardName = 'Name on card is required';
    if (cardNumber.replace(/\s/g, '').length < 16) newErrors.cardNumber = 'Valid card number required';
    if (expiry.length < 5) newErrors.expiry = 'Valid expiry date required';
    if (cvc.length < 3) newErrors.cvc = 'Valid CVC required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) onNext();
  };

  return (
    <div className="space-y-6">
      <h2 className="font-heading text-2xl font-light text-charcoal">Payment</h2>

      {/* Express Pay */}
      <div className="space-y-2">
        <p className="font-body text-xs text-muted-foreground uppercase tracking-widest mb-3">Express Checkout</p>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            className="flex items-center justify-center gap-2 border border-border-subtle rounded py-3 px-4 font-body text-sm text-charcoal hover:border-gold/40 transition-colors bg-warm-white"
            aria-label="Pay with Apple Pay (simulated)"
          >
            <Smartphone size={16} />
            Apple Pay
          </button>
          <button
            type="button"
            className="flex items-center justify-center gap-2 border border-border-subtle rounded py-3 px-4 font-body text-sm text-charcoal hover:border-gold/40 transition-colors bg-warm-white"
            aria-label="Pay with Google Pay (simulated)"
          >
            <CreditCard size={16} />
            Google Pay
          </button>
        </div>
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-border-subtle" />
          <span className="font-body text-xs text-muted-foreground">or pay by card</span>
          <div className="flex-1 h-px bg-border-subtle" />
        </div>
      </div>

      {/* Card Form */}
      <div className="space-y-4">
        <div>
          <Label htmlFor="card-name" className="font-body text-sm text-charcoal mb-1.5 block">Name on Card</Label>
          <Input
            id="card-name"
            value={cardName}
            onChange={e => setCardName(e.target.value)}
            placeholder="Jane Smith"
            className={`font-body text-sm border-border-subtle focus:border-gold ${errors.cardName ? 'border-error' : ''}`}
            aria-invalid={!!errors.cardName}
          />
          {errors.cardName && <p className="font-body text-xs text-error mt-1" role="alert">{errors.cardName}</p>}
        </div>

        <div>
          <Label htmlFor="card-number" className="font-body text-sm text-charcoal mb-1.5 block">Card Number</Label>
          <div className="relative">
            <Input
              id="card-number"
              value={cardNumber}
              onChange={e => setCardNumber(formatCardNumber(e.target.value))}
              placeholder="1234 5678 9012 3456"
              className={`font-body text-sm border-border-subtle focus:border-gold pr-10 ${errors.cardNumber ? 'border-error' : ''}`}
              aria-invalid={!!errors.cardNumber}
              inputMode="numeric"
            />
            <CreditCard size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          </div>
          {errors.cardNumber && <p className="font-body text-xs text-error mt-1" role="alert">{errors.cardNumber}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="card-expiry" className="font-body text-sm text-charcoal mb-1.5 block">Expiry Date</Label>
            <Input
              id="card-expiry"
              value={expiry}
              onChange={e => setExpiry(formatExpiry(e.target.value))}
              placeholder="MM/YY"
              className={`font-body text-sm border-border-subtle focus:border-gold ${errors.expiry ? 'border-error' : ''}`}
              aria-invalid={!!errors.expiry}
              inputMode="numeric"
            />
            {errors.expiry && <p className="font-body text-xs text-error mt-1" role="alert">{errors.expiry}</p>}
          </div>
          <div>
            <Label htmlFor="card-cvc" className="font-body text-sm text-charcoal mb-1.5 block">CVC</Label>
            <Input
              id="card-cvc"
              value={cvc}
              onChange={e => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder="123"
              className={`font-body text-sm border-border-subtle focus:border-gold ${errors.cvc ? 'border-error' : ''}`}
              aria-invalid={!!errors.cvc}
              inputMode="numeric"
            />
            {errors.cvc && <p className="font-body text-xs text-error mt-1" role="alert">{errors.cvc}</p>}
          </div>
        </div>
      </div>

      {/* Discount Code */}
      <div className="pt-4 border-t border-border-subtle">
        <div className="flex items-center gap-1.5 mb-1.5">
          <Tag size={14} className="text-charcoal" />
          <Label htmlFor="discount-code" className="font-body text-sm text-charcoal">
            Discount Code
          </Label>
        </div>
        <div className="flex gap-2">
          <Input
            id="discount-code"
            value={discountCode}
            onChange={e => onDiscountChange(e.target.value)}
            placeholder="Enter code"
            className="font-body text-sm border-border-subtle focus:border-gold uppercase"
          />
          <Button
            type="button"
            variant="outline"
            onClick={applyDiscount}
            className="font-body text-sm border-charcoal text-charcoal hover:bg-charcoal hover:text-warm-white whitespace-nowrap"
          >
            Apply
          </Button>
        </div>
        {discountError && (
          <p className="font-body text-xs text-error mt-1.5 flex items-center gap-1" role="alert">
            <AlertCircle size={12} /> {discountError}
          </p>
        )}
        {discountSuccess && (
          <p className="font-body text-xs text-success mt-1.5 flex items-center gap-1">
            <CheckCircle size={12} /> {discountSuccess}
          </p>
        )}
      </div>

      <p className="font-body text-xs text-muted-foreground flex items-center gap-1.5">
        <span>🔒</span> Your payment information is secure and encrypted. (Demo mode — no real charges.)
      </p>

      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 font-body text-sm border-border-subtle text-charcoal"
        >
          Back
        </Button>
        <Button
          onClick={handleNext}
          className="flex-1 bg-charcoal text-warm-white hover:bg-charcoal/90 font-body text-sm tracking-wide"
        >
          Review Order
        </Button>
      </div>
    </div>
  );
}
