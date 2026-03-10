import { ArrowLeft, Star, Check, Shield, Truck, RotateCcw, Users, Wrench, Package, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { GlobalCTA } from '@/components/ui/custom/GlobalCTA';

export function Builder() {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async () => {
    setIsProcessing(true);
    
    // Simulate checkout redirect - will be replaced with Stripe
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In production: window.location.href = stripeCheckoutUrl
    alert('This would redirect to Stripe Checkout in production.\n\nCheckout URL: https://checkout.stripe.com/c/pay/cs_test_...');
    
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC] pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/pricing')}
          className="flex items-center gap-2 text-gray-500 hover:text-[#1A1A2E] mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to plans
        </button>

        {/* Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider">
              <Star className="h-3 w-3" />
              Most Popular
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
              <Users className="h-3 w-3" />
              Recommended ages 8-13
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider">
              <Check className="h-3 w-3" />
              Available Now
            </span>
          </div>
          
          <h1 className="font-['Nunito'] font-black text-4xl sm:text-5xl text-[#1A1A2E] mb-4">
            Builder
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl">
            Our most popular choice for growing engineers. More complex builds with AI assistant support.
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
            <div className="flex justify-center mb-2">
              {[...Array(3)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#FFD23F] text-[#FFD23F]" />
              ))}
              {[...Array(2)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-gray-200" />
              ))}
            </div>
            <p className="text-sm text-gray-500">Difficulty</p>
            <p className="font-semibold text-[#1A1A2E]">Intermediate</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
            <p className="text-3xl font-bold text-[#FF6B35] mb-1">45-60</p>
            <p className="text-sm text-gray-500">Minutes/week</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
            <p className="text-3xl font-bold text-[#10B981] mb-1">$49</p>
            <p className="text-sm text-gray-500">Per month</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
            <p className="text-3xl font-bold text-[#3B82F6] mb-1">Monthly</p>
            <p className="text-sm text-gray-500">New builds</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Who it's for */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-4">
                Who it&apos;s for
              </h2>
              <ul className="space-y-3">
                {[
                  'Kids ages 8-13 ready for more challenging builds',
                  'Families who have outgrown beginner kits',
                  'Kids interested in coding and sensors',
                  'Parents who want detailed progress tracking',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <Check className="h-5 w-5 text-[#10B981] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* What's included */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-4">
                What&apos;s included
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: Package, text: 'Monthly intermediate kit' },
                  { icon: Zap, text: 'Interactive 3D instructions' },
                  { icon: Check, text: 'AI assistant help (coming soon)' },
                  { icon: Check, text: 'Full parent dashboard' },
                  { icon: Check, text: 'Progress tracking' },
                  { icon: Check, text: 'Priority email support' },
                  { icon: Check, text: 'Access to learning platform' },
                  { icon: Check, text: 'Cancel anytime' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#FF6B35]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-4 w-4 text-[#FF6B35]" />
                    </div>
                    <span className="text-gray-600 text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Example kit contents */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-4">
                Example kit contents
              </h2>
              <div className="aspect-video bg-gradient-to-br from-[#FFF0E6] to-[#FFF9E6] rounded-xl flex items-center justify-center mb-4">
                <div className="text-center">
                  <Package className="h-12 w-12 text-[#FF6B35] mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Kit contents image</p>
                  <p className="text-xs text-gray-400">/images/builder-kit-contents.jpg</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                Builder kits include more advanced components like ultrasonic sensors, light sensors, 
                and more powerful motors. Each kit builds on previous skills.
              </p>
            </div>

            {/* Safety & Tools */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#FFD23F]/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-[#FFD23F]" />
                </div>
                <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E]">
                  Safety & tools
                </h2>
              </div>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                  All parts are kid-safe with no sharp edges
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                  No soldering required—snap-together connections
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                  Small screwdrivers included in first kit
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                  Adult supervision recommended for first build
                </li>
              </ul>
            </div>

            {/* FAQ Snippet */}
            <div className="bg-[#FFF0E6] rounded-2xl p-6 border border-[#FF6B35]/20">
              <h2 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E] mb-3">
                Frequently asked
              </h2>
              <div className="space-y-3">
                <details className="group">
                  <summary className="flex justify-between items-center cursor-pointer text-sm font-medium text-[#1A1A2E]">
                    Can we switch from Starter to Builder?
                    <span className="transition group-open:rotate-180">▼</span>
                  </summary>
                  <p className="text-sm text-gray-600 mt-2">
                    Yes! You can upgrade or change plans anytime from your account dashboard.
                  </p>
                </details>
                <details className="group">
                  <summary className="flex justify-between items-center cursor-pointer text-sm font-medium text-[#1A1A2E]">
                    What is the AI assistant?
                    <span className="transition group-open:rotate-180">▼</span>
                  </summary>
                  <p className="text-sm text-gray-600 mt-2">
                    Our AI assistant helps answer questions about builds and provides hints when stuck. 
                    Coming soon to all Builder plans.
                  </p>
                </details>
              </div>
            </div>
          </div>

          {/* Right: Checkout Card */}
          <div>
            <div className="sticky top-24 space-y-4">
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-[#1A1A2E]">$49</span>
                  <span className="text-gray-500">/month</span>
                </div>
                <p className="text-gray-600 text-sm mb-6">
                  Free shipping. Cancel anytime.
                </p>

                {/* Order Summary */}
                <div className="bg-[#FAFBFC] rounded-xl p-4 mb-6">
                  <h3 className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                    Order Summary
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-[#1A1A2E]">
                      <span>Builder Plan</span>
                      <span>$49.00</span>
                    </div>
                    <div className="flex justify-between text-[#1A1A2E]">
                      <span>Shipping</span>
                      <span className="text-[#10B981]">Free</span>
                    </div>
                    <div className="border-t border-gray-200 pt-2 mt-2">
                      <div className="flex justify-between font-bold text-[#1A1A2E]">
                        <span>Total today</span>
                        <span>$49.00</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="w-full bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-14 text-lg rounded-xl"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : (
                    'Subscribe Now'
                  )}
                </Button>

                <p className="text-center text-xs text-gray-400 mt-4">
                  Secure checkout powered by Stripe
                </p>

                {/* Trust Badges */}
                <div className="flex justify-center gap-4 mt-4 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <Shield className="h-5 w-5 text-[#10B981] mx-auto mb-1" />
                    <p className="text-xs text-gray-400">Secure</p>
                  </div>
                  <div className="text-center">
                    <Truck className="h-5 w-5 text-[#3B82F6] mx-auto mb-1" />
                    <p className="text-xs text-gray-400">Free Ship</p>
                  </div>
                  <div className="text-center">
                    <RotateCcw className="h-5 w-5 text-[#FFD23F] mx-auto mb-1" />
                    <p className="text-xs text-gray-400">Cancel</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center">
                    <Wrench className="h-5 w-5 text-[#FF6B35]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1A1A2E]">Need help choosing?</p>
                    <p className="text-sm text-gray-500">Compare all plans</p>
                  </div>
                </div>
                <Button
                  onClick={() => navigate('/pricing')}
                  variant="outline"
                  className="w-full border-gray-200 text-[#1A1A2E] hover:bg-gray-50"
                >
                  View plan comparison
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <GlobalCTA />
    </div>
  );
}
