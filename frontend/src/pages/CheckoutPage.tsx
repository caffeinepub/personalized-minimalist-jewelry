import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../context/CartContext';
import { useCreateOrder } from '../hooks/useQueries';
import CheckoutProgressIndicator from '../components/checkout/CheckoutProgressIndicator';
import ShippingStep, { ShippingFormData } from '../components/checkout/ShippingStep';
import PaymentStep from '../components/checkout/PaymentStep';
import ReviewStep from '../components/checkout/ReviewStep';
import { Variant_express_2_3_days_standard_5_7_days_overnight, Material } from '../backend';
import { toast } from 'sonner';

const DEFAULT_SHIPPING: ShippingFormData = {
  name: '',
  email: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  country: 'United States',
  shippingSpeed: Variant_express_2_3_days_standard_5_7_days_overnight.standard_5_7_days,
};

const SHIPPING_COSTS: Record<string, number> = {
  [Variant_express_2_3_days_standard_5_7_days_overnight.standard_5_7_days]: 0,
  [Variant_express_2_3_days_standard_5_7_days_overnight.express_2_3_days]: 12,
  [Variant_express_2_3_days_standard_5_7_days_overnight.overnight]: 25,
};

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState<ShippingFormData>(DEFAULT_SHIPPING);
  const [discountCode, setDiscountCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const { items, subtotal, clearCart } = useCart();
  const createOrder = useCreateOrder();
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    const shippingCost = SHIPPING_COSTS[shipping.shippingSpeed] || 0;
    const taxEstimate = subtotal * 0.08;
    const discountValue = subtotal * (discountAmount / 100);
    const total = subtotal + shippingCost + taxEstimate - discountValue;
    const orderId = `ORD-${Date.now()}`;

    const order = {
      id: orderId,
      lineItems: items.map(item => ({
        productId: item.productId,
        variant: item.variant as Material,
        engravingText: item.personalization.engravingText,
        fontChoice: item.personalization.fontChoice,
        caseOption: item.personalization.caseOption,
        monogram: item.personalization.monogram,
        birthstoneColor: item.personalization.birthstoneColor,
        chainLength: item.personalization.chainLength,
        quantity: BigInt(item.quantity),
        unitPrice: BigInt(Math.round(item.totalPrice * 100)),
        giftWrap: item.personalization.giftWrap,
        giftMessage: item.personalization.giftMessage,
      })),
      shipping: {
        name: shipping.name,
        email: shipping.email,
        address: `${shipping.address}, ${shipping.city}, ${shipping.state} ${shipping.zip}`,
        shippingSpeed: shipping.shippingSpeed,
      },
      totalAmount: BigInt(Math.round(total * 100)),
      createdAt: BigInt(Date.now() * 1_000_000),
    };

    try {
      await createOrder.mutateAsync(order);
      clearCart();
      navigate({ to: '/order-confirmation/$orderId', params: { orderId } });
    } catch (err) {
      toast.error('Failed to place order. Please try again.');
    }
  };

  if (items.length === 0 && step === 1) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <p className="font-heading text-2xl font-light text-charcoal mb-4">Your cart is empty.</p>
        <button
          onClick={() => navigate({ to: '/shop' })}
          className="font-body text-sm text-gold underline"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-heading text-[2rem] font-light text-charcoal text-center mb-8">Checkout</h1>
      <CheckoutProgressIndicator currentStep={step} />

      {step === 1 && (
        <ShippingStep
          data={shipping}
          onChange={setShipping}
          onNext={() => setStep(2)}
        />
      )}
      {step === 2 && (
        <PaymentStep
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
          discountCode={discountCode}
          onDiscountChange={setDiscountCode}
          discountAmount={discountAmount}
          onDiscountApply={setDiscountAmount}
        />
      )}
      {step === 3 && (
        <ReviewStep
          items={items}
          shipping={shipping}
          discountAmount={discountAmount}
          onBack={() => setStep(2)}
          onPlaceOrder={handlePlaceOrder}
          isLoading={createOrder.isPending}
        />
      )}
    </div>
  );
}
