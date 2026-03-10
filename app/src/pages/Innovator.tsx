import { ArrowLeft, Clock, Check, Sparkles, Users, Star, Wrench, Shield, Package, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { WaitlistForm } from '@/components/ui/custom/WaitlistForm';
import { Button } from '@/components/ui/button';
import { GlobalCTA } from '@/components/ui/custom/GlobalCTA';

export function Innovator() {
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
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 text-[#3B82F6] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="h-3 w-3" />
              Premium
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
              <Users className="h-3 w-3" />
              Recommended ages 13+
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-200 text-gray-500 font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider">
              <Clock className="h-3 w-3" />
              Waitlist Only
            </span>
          </div>
          
          <h1 className="font-['Nunito'] font-black text-4xl sm:text-5xl text-[#1A1A2E] mb-4">
            Innovator
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl">
            The ultimate robotics experience for serious young engineers. Advanced projects with full component access.
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
            <div className="flex justify-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#FFD23F] text-[#FFD23F]" />
              ))}
            </div>
            <p className="text-sm text-gray-500">Difficulty</p>
            <p className="font-semibold text-[#1A1A2E]">Advanced</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
            <p className="text-3xl font-bold text-[#FF6B35] mb-1">60-90</p>
            <p className="text-sm text-gray-500">Minutes/week</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
            <p className="text-3xl font-bold text-[#10B981] mb-1">$69</p>
            <p className="text-sm text-gray-500">Per month</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
            <p className="text-3xl font-bold text-[#3B82F6] mb-1">Full</p>
            <p className="text-sm text-gray-500">Component Access</p>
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
                  'Teens ages 13+ passionate about engineering',
                  'Kids who have outgrown intermediate kits',
                  'Aspiring engineers and future STEM majors',
                  'Students preparing for robotics competitions',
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
                  { icon: Package, text: 'Monthly advanced kit' },
                  { icon: Zap, text: 'Full component library access' },
                  { icon: Check, text: 'Advanced project guides' },
                  { icon: Check, text: 'Community challenges' },
                  { icon: Check, text: 'Early access to new builds' },
                  { icon: Check, text: 'Priority support' },
                  { icon: Check, text: 'Cancel anytime' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-4 w-4 text-[#3B82F6]" />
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
              <div className="aspect-video bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] rounded-xl flex items-center justify-center mb-4">
                <div className="text-center">
                  <Package className="h-12 w-12 text-[#3B82F6] mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Kit contents image</p>
                  <p className="text-xs text-gray-400">/images/innovator-kit-contents.jpg</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                Innovator kits include advanced microcontrollers, breadboards, sensors, motors, and 
                components for custom circuit design. Build truly unique projects.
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
                  All components are safe when used as directed
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                  Breadboard prototyping—no permanent soldering required
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                  Complete toolset included in first kit
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                  Advanced safety guides for complex builds
                </li>
              </ul>
            </div>

            {/* FAQ Snippet */}
            <div className="bg-[#EFF6FF] rounded-2xl p-6 border border-[#3B82F6]/20">
              <h2 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E] mb-3">
                Frequently asked
              </h2>
              <div className="space-y-3">
                <details className="group">
                  <summary className="flex justify-between items-center cursor-pointer text-sm font-medium text-[#1A1A2E]">
                    What is full component library access?
                    <span className="transition group-open:rotate-180">▼</span>
                  </summary>
                  <p className="text-sm text-gray-600 mt-2">
                    Access to our entire catalog of sensors, motors, and components for custom projects beyond the monthly kits.
                  </p>
                </details>
                <details className="group">
                  <summary className="flex justify-between items-center cursor-pointer text-sm font-medium text-[#1A1A2E]">
                    Is there a long-term commitment?
                    <span className="transition group-open:rotate-180">▼</span>
                  </summary>
                  <p className="text-sm text-gray-600 mt-2">
                    No! You can cancel anytime. We recommend at least 3 months to see real progress.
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
                  <span className="text-4xl font-bold text-[#1A1A2E]">$69</span>
                  <span className="text-gray-500">/month</span>
                </div>
                <p className="text-gray-600 text-sm mb-6">
                  Free shipping. Cancel anytime.
                </p>
                
                <div className="bg-[#3B82F6]/5 border border-[#3B82F6]/20 rounded-xl p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-[#3B82F6]" />
                    <span className="font-semibold text-[#1A1A2E]">Limited availability</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Innovator subscriptions are limited to ensure quality support. 
                    Join the waitlist to secure your spot. Expected: 3-4 weeks.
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
                  <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
                    <Wrench className="h-5 w-5 text-[#3B82F6]" />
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
              Join the Innovator waitlist
            </h2>
            <p className="text-gray-600 mb-6 text-center">
              Secure your spot for the ultimate engineering experience.
            </p>
            <WaitlistForm tierName="Innovator" tierId="innovator" />
          </div>
        </div>
      </div>

      <GlobalCTA />
    </div>
  );
}
