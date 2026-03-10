import { ArrowLeft, Clock, Check, Users, Star, Wrench, Shield, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { WaitlistForm } from '@/components/ui/custom/WaitlistForm';
import { Button } from '@/components/ui/button';
import { GlobalCTA } from '@/components/ui/custom/GlobalCTA';

export function Starter() {
  const navigate = useNavigate();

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
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider">
              <Clock className="h-3 w-3" />
              Waitlist
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
              <Users className="h-3 w-3" />
              Recommended ages 5-8
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-200 text-gray-500 font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider">
              <Clock className="h-3 w-3" />
              Waitlist Only
            </span>
          </div>
          
          <h1 className="font-['Nunito'] font-black text-4xl sm:text-5xl text-[#1A1A2E] mb-4">
            Starter
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl">
            Perfect for young makers starting their engineering journey. Simple builds that introduce core concepts.
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
            <div className="flex justify-center mb-2">
              {[...Array(2)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#FFD23F] text-[#FFD23F]" />
              ))}
              {[...Array(3)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-gray-200" />
              ))}
            </div>
            <p className="text-sm text-gray-500">Difficulty</p>
            <p className="font-semibold text-[#1A1A2E]">Beginner</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
            <p className="text-3xl font-bold text-[#FF6B35] mb-1">30-45</p>
            <p className="text-sm text-gray-500">Minutes/week</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
            <p className="text-3xl font-bold text-[#10B981] mb-1">$39</p>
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
                  'Kids ages 5-8 who are curious about how things work',
                  'Families new to robotics and STEM',
                  'Parents who want guided, age-appropriate activities',
                  'Young learners who enjoy hands-on projects',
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
                  { icon: Package, text: 'Monthly beginner kit' },
                  { icon: Check, text: 'Step-by-step 3D instructions' },
                  { icon: Check, text: 'Access to learning platform' },
                  { icon: Check, text: 'Email support' },
                  { icon: Check, text: 'Parent progress dashboard' },
                  { icon: Check, text: 'Cancel anytime' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-4 w-4 text-[#10B981]" />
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
                  <p className="text-xs text-gray-400">/images/starter-kit-contents.jpg</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                Each Starter kit includes pre-cut parts, motors, wheels, sensors, and all necessary 
                hardware. No additional tools required.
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
                  Kid-safe, rounded-edge parts with no sharp corners
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                  No soldering or dangerous tools required
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                  Adult supervision recommended for ages 5-6
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                  All components are non-toxic and RoHS compliant
                </li>
              </ul>
            </div>

            {/* FAQ Snippet */}
            <div className="bg-[#FFF9E6] rounded-2xl p-6 border border-[#FFD23F]/30">
              <h2 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E] mb-3">
                Frequently asked
              </h2>
              <div className="space-y-3">
                <details className="group">
                  <summary className="flex justify-between items-center cursor-pointer text-sm font-medium text-[#1A1A2E]">
                    Can my 4-year-old do this?
                    <span className="transition group-open:rotate-180">▼</span>
                  </summary>
                  <p className="text-sm text-gray-600 mt-2">
                    We recommend ages 5+ for Starter. Younger children may enjoy the builds with significant adult help.
                  </p>
                </details>
                <details className="group">
                  <summary className="flex justify-between items-center cursor-pointer text-sm font-medium text-[#1A1A2E]">
                    What if we get stuck?
                    <span className="transition group-open:rotate-180">▼</span>
                  </summary>
                  <p className="text-sm text-gray-600 mt-2">
                    Every kit includes detailed 3D instructions. Email support is included with Starter plans.
                  </p>
                </details>
              </div>
            </div>
          </div>

          {/* Right: Waitlist Card */}
          <div>
            <div className="sticky top-24">
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-4">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-[#1A1A2E]">$39</span>
                  <span className="text-gray-500">/month</span>
                </div>
                <p className="text-gray-600 text-sm mb-6">
                  Free shipping. Cancel anytime.
                </p>
                
                <div className="bg-[#FFF9E6] border border-[#FFD23F]/30 rounded-xl p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-[#FFD23F]" />
                    <span className="font-semibold text-[#1A1A2E]">Currently waitlisted</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    We&apos;re at capacity for new Starter subscriptions. Join the waitlist 
                    and we&apos;ll notify you when spots open. Expected: 2-3 weeks.
                  </p>
                </div>

                <Button
                  onClick={() => {
                    const el = document.getElementById('waitlist-form');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-12"
                >
                  Join Waitlist
                </Button>
              </div>

              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 flex items-center justify-center">
                    <Wrench className="h-5 w-5 text-[#10B981]" />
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

        {/* Waitlist Form Section */}
        <div id="waitlist-form" className="mt-16 max-w-xl mx-auto">
          <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
            <h2 className="font-['Nunito'] font-bold text-2xl text-[#1A1A2E] mb-2 text-center">
              Join the Starter waitlist
            </h2>
            <p className="text-gray-600 mb-6 text-center">
              Be the first to know when Starter subscriptions reopen.
            </p>
            <WaitlistForm tierName="Starter" tierId="starter" />
          </div>
        </div>
      </div>

      <GlobalCTA />
    </div>
  );
}
