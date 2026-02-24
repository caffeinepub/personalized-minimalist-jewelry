import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';
import { Variant_express_2_3_days_standard_5_7_days_overnight } from '../../backend';

export interface ShippingFormData {
  name: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  shippingSpeed: Variant_express_2_3_days_standard_5_7_days_overnight;
}

interface ShippingStepProps {
  data: ShippingFormData;
  onChange: (data: ShippingFormData) => void;
  onNext: () => void;
}

const SHIPPING_OPTIONS = [
  { value: Variant_express_2_3_days_standard_5_7_days_overnight.standard_5_7_days, label: 'Standard', desc: '5–7 business days', price: 'Free' },
  { value: Variant_express_2_3_days_standard_5_7_days_overnight.express_2_3_days, label: 'Express', desc: '2–3 business days', price: '$12.00' },
  { value: Variant_express_2_3_days_standard_5_7_days_overnight.overnight, label: 'Overnight', desc: 'Next business day', price: '$25.00' },
];

export default function ShippingStep({ data, onChange, onNext }: ShippingStepProps) {
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingFormData, string>>>({});

  const validate = () => {
    const newErrors: Partial<Record<keyof ShippingFormData, string>> = {};
    if (!data.name.trim()) newErrors.name = 'Full name is required';
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) newErrors.email = 'Valid email is required';
    if (!data.address.trim()) newErrors.address = 'Address is required';
    if (!data.city.trim()) newErrors.city = 'City is required';
    if (!data.zip.trim()) newErrors.zip = 'ZIP / Postal code is required';
    if (!data.country.trim()) newErrors.country = 'Country is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) onNext();
  };

  const isInternational = data.country && data.country.toLowerCase() !== 'us' && data.country.toLowerCase() !== 'united states';

  const field = (id: keyof ShippingFormData, label: string, placeholder: string, type = 'text') => (
    <div>
      <Label htmlFor={id} className="font-body text-sm text-charcoal mb-1.5 block">{label}</Label>
      <Input
        id={id}
        type={type}
        value={data[id] as string}
        onChange={e => onChange({ ...data, [id]: e.target.value })}
        placeholder={placeholder}
        className={`font-body text-sm border-border-subtle focus:border-gold ${errors[id] ? 'border-error' : ''}`}
        aria-describedby={errors[id] ? `${id}-error` : undefined}
        aria-invalid={!!errors[id]}
      />
      {errors[id] && (
        <p id={`${id}-error`} className="font-body text-xs text-error mt-1 flex items-center gap-1" role="alert">
          <AlertCircle size={12} className="shrink-0" /> {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-light text-charcoal mb-6">Shipping Information</h2>
        <div className="space-y-4">
          {field('name', 'Full Name', 'Jane Smith')}
          {field('email', 'Email Address', 'jane@example.com', 'email')}
          {field('address', 'Street Address', '123 Main Street')}
          <div className="grid grid-cols-2 gap-4">
            {field('city', 'City', 'New York')}
            {field('state', 'State / Province', 'NY')}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {field('zip', 'ZIP / Postal Code', '10001')}
            {field('country', 'Country', 'United States')}
          </div>
        </div>
      </div>

      {isInternational && (
        <div className="bg-gold/10 border border-gold/30 rounded p-4 flex gap-3">
          <AlertCircle size={16} className="text-gold shrink-0 mt-0.5" />
          <div>
            <p className="font-body text-sm font-medium text-charcoal">International Order</p>
            <p className="font-body text-xs text-muted-foreground mt-1">
              International orders may be subject to customs duties and taxes upon arrival. These fees are the responsibility of the recipient and are not included in your order total.
            </p>
          </div>
        </div>
      )}

      <div>
        <h3 className="font-body text-sm font-medium text-charcoal mb-3">Shipping Speed</h3>
        <RadioGroup
          value={data.shippingSpeed}
          onValueChange={v => onChange({ ...data, shippingSpeed: v as Variant_express_2_3_days_standard_5_7_days_overnight })}
          className="space-y-2"
          aria-label="Shipping speed"
        >
          {SHIPPING_OPTIONS.map(opt => (
            <div key={opt.value} className={`flex items-center justify-between border rounded p-3 cursor-pointer transition-colors ${
              data.shippingSpeed === opt.value ? 'border-gold bg-gold/5' : 'border-border-subtle hover:border-gold/40'
            }`}>
              <div className="flex items-center gap-3">
                <RadioGroupItem value={opt.value} id={`shipping-${opt.value}`} />
                <label htmlFor={`shipping-${opt.value}`} className="cursor-pointer">
                  <span className="font-body text-sm font-medium text-charcoal">{opt.label}</span>
                  <span className="font-body text-xs text-muted-foreground ml-2">{opt.desc}</span>
                </label>
              </div>
              <span className="font-body text-sm font-medium text-charcoal">{opt.price}</span>
            </div>
          ))}
        </RadioGroup>
      </div>

      <Button
        onClick={handleNext}
        className="w-full bg-charcoal text-warm-white hover:bg-charcoal/90 font-body text-sm tracking-wide py-3 h-auto"
      >
        Continue to Payment
      </Button>
    </div>
  );
}
