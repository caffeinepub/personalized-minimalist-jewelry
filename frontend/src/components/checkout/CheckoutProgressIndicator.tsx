import { Check } from 'lucide-react';

interface CheckoutProgressIndicatorProps {
  currentStep: number;
}

const steps = [
  { label: 'Shipping', number: 1 },
  { label: 'Payment', number: 2 },
  { label: 'Review', number: 3 },
];

export default function CheckoutProgressIndicator({ currentStep }: CheckoutProgressIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((step, i) => (
        <div key={step.number} className="flex items-center">
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                step.number < currentStep
                  ? 'bg-charcoal border-charcoal text-warm-white'
                  : step.number === currentStep
                  ? 'bg-warm-white border-gold text-gold'
                  : 'bg-warm-white border-border-subtle text-muted-foreground'
              }`}
              aria-current={step.number === currentStep ? 'step' : undefined}
            >
              {step.number < currentStep ? (
                <Check size={14} />
              ) : (
                <span className="font-body text-xs font-medium">{step.number}</span>
              )}
            </div>
            <span className={`font-body text-xs tracking-wide ${
              step.number === currentStep ? 'text-charcoal font-medium' : 'text-muted-foreground'
            }`}>
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`w-16 sm:w-24 h-px mx-2 mb-5 transition-colors ${
              step.number < currentStep ? 'bg-charcoal' : 'bg-border-subtle'
            }`} />
          )}
        </div>
      ))}
    </div>
  );
}
