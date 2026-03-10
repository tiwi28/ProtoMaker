import { ArrowLeft, Star, Check, Shield, Truck, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export function Tier2() {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async () => {
    setIsProcessing(true);
    
    // Simulate checkout redirect
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, this would redirect to Stripe Checkout
    // window.location.href = 'https://checkout.stripe.com/...';
    
    alert('This would redirect to Stripe Checkout in production.\n\nCheckout URL: https://checkout.stripe.com/c/pay/cs_test_...');
    
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-[#1B1D3D] pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/tiers')}
          className="flex items-center gap-2 text-[#B8C0FF] hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to plans
        </button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Plan Details */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6B93B]/20 text-[#F6B93B] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider mb-4">
              <Star className="h-3 w-3" />
              Most Popular
            </div>

            <h1 className="font-['Nunito'] font-black text-4xl sm:text-5xl text-white mb-4">
              Learner Plan
            </h1>

            <p className="text-xl text-[#B8C0FF] mb-6">
              Our most popular choice. Save $18 and get access to Kits 1 & 2 with bonus challenges.
            </p>

            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-5xl font-bold text-white">$99</span>
              <span className="text-[#9AA3C0]">/3 months</span>
            </div>
            <p className="text-[#00E5A8] font-medium mb-8">
              Save $18 compared to monthly
            </p>

            <div className="bg-[#2A2E5F] rounded-2xl p-6 mb-8">
              <h2 className="font-['Nunito'] font-bold text-lg text-white mb-4">
                What&apos;s included
              </h2>
              <ul className="space-y-3">
                {[
                  'Kit 01: Motion Lab',
                  'Kit 02: Sensor Station',
                  'Bonus challenge pack',
                  'Priority support',
                  'Parent dashboard',
                  'Progress tracking',
                  'Cancel anytime',
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#B8C0FF]">
                    <Check className="h-5 w-5 text-[#00E5A8] flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-[#00E5A8]/20 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-[#00E5A8]" />
                </div>
                <p className="text-xs text-[#9AA3C0]">Secure checkout</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-[#4FACFE]/20 flex items-center justify-center">
                  <Truck className="h-5 w-5 text-[#4FACFE]" />
                </div>
                <p className="text-xs text-[#9AA3C0]">Free shipping</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-[#F6B93B]/20 flex items-center justify-center">
                  <RotateCcw className="h-5 w-5 text-[#F6B93B]" />
                </div>
                <p className="text-xs text-[#9AA3C0]">Cancel anytime</p>
              </div>
            </div>
          </div>

          {/* Right: Checkout Card */}
          <div>
            <div className="bg-white rounded-3xl p-8">
              <h2 className="font-['Nunito'] font-bold text-2xl text-[#1B1D3D] mb-2">
                Start your subscription
              </h2>
              <p className="text-[#1B1D3D]/60 mb-6">
                First kit ships within 2 business days.
              </p>

              {/* Order Summary */}
              <div className="bg-[#F4F6FF] rounded-2xl p-6 mb-6">
                <h3 className="font-['Space_Grotesk'] text-sm font-semibold uppercase tracking-wider text-[#1B1D3D]/60 mb-4">
                  Order Summary
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-[#1B1D3D]">
                    <span>Learner Plan (3 months)</span>
                    <span>$99.00</span>
                  </div>
                  <div className="flex justify-between text-[#1B1D3D]">
                    <span>Shipping</span>
                    <span className="text-[#00E5A8]">Free</span>
                  </div>
                  <div className="border-t border-[#E2E5F5] pt-3">
                    <div className="flex justify-between font-bold text-[#1B1D3D]">
                      <span>Total today</span>
                      <span>$99.00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <Button
                onClick={handleCheckout}
                disabled={isProcessing}
                className="w-full bg-[#F6B93B] text-[#1B1D3D] hover:bg-[#F6B93B]/90 font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-14 text-lg"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-[#1B1D3D] border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : (
                  'Subscribe Now'
                )}
              </Button>

              <p className="text-center text-xs text-[#9AA3C0] mt-4">
                You will be redirected to our secure payment processor.
              </p>

              {/* Payment Methods */}
              <div className="flex justify-center gap-3 mt-6 pt-6 border-t border-[#E2E5F5]">
                <div className="w-10 h-6 bg-[#1B1D3D]/10 rounded flex items-center justify-center text-xs font-bold text-[#1B1D3D]/40">
                  VISA
                </div>
                <div className="w-10 h-6 bg-[#1B1D3D]/10 rounded flex items-center justify-center text-xs font-bold text-[#1B1D3D]/40">
                  MC
                </div>
                <div className="w-10 h-6 bg-[#1B1D3D]/10 rounded flex items-center justify-center text-xs font-bold text-[#1B1D3D]/40">
                  AMEX
                </div>
              </div>
            </div>

            {/* Note */}
            <div className="mt-6 bg-[#2A2E5F] rounded-2xl p-6">
              <h3 className="font-['Nunito'] font-bold text-sm text-white mb-2">
                What happens next?
              </h3>
              <ol className="space-y-2 text-sm text-[#B8C0FF]">
                <li className="flex gap-2">
                  <span className="text-[#F6B93B]">1.</span>
                  Complete secure checkout
                </li>
                <li className="flex gap-2">
                  <span className="text-[#F6B93B]">2.</span>
                  Receive welcome email with tracking info
                </li>
                <li className="flex gap-2">
                  <span className="text-[#F6B93B]">3.</span>
                  Kit ships within 2 business days
                </li>
                <li className="flex gap-2">
                  <span className="text-[#F6B93B]">4.</span>
                  Start building and learning!
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
