import { ArrowLeft, Clock, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { WaitlistForm } from '@/components/ui/custom/WaitlistForm';

export function Tier1() {
  const navigate = useNavigate();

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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4FACFE]/20 text-[#4FACFE] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider mb-4">
              <Clock className="h-3 w-3" />
              Join the waitlist
            </div>

            <h1 className="font-['Nunito'] font-black text-4xl sm:text-5xl text-white mb-4">
              Starter Plan
            </h1>

            <p className="text-xl text-[#B8C0FF] mb-6">
              Perfect for trying out robotics. Get Kit 01 and see if RoboSpark is right for your family.
            </p>

            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-bold text-white">$39</span>
              <span className="text-[#9AA3C0]">/month</span>
            </div>

            <div className="bg-[#2A2E5F] rounded-2xl p-6 mb-8">
              <h2 className="font-['Nunito'] font-bold text-lg text-white mb-4">
                What&apos;s included
              </h2>
              <ul className="space-y-3">
                {[
                  'Kit 01: Motion Lab',
                  'Step-by-step build guides',
                  'Access to learning app',
                  'Email support',
                  'Cancel anytime',
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#B8C0FF]">
                    <Check className="h-5 w-5 text-[#00E5A8] flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F6B93B]/10 border border-[#F6B93B]/30 rounded-2xl p-6">
              <h3 className="font-['Nunito'] font-bold text-lg text-[#F6B93B] mb-2">
                Why the waitlist?
              </h3>
              <p className="text-[#B8C0FF] text-sm">
                We&apos;re currently at capacity for new Starter subscriptions. 
                Join the waitlist and we&apos;ll notify you as soon as spots open up. 
                Expected wait time: 2-3 weeks.
              </p>
            </div>
          </div>

          {/* Right: Waitlist Form */}
          <div>
            <div className="bg-[#1B1D3D] border-2 border-[#4FACFE]/30 rounded-3xl p-8">
              <h2 className="font-['Nunito'] font-bold text-2xl text-white mb-2">
                Join the waitlist
              </h2>
              <p className="text-[#B8C0FF] mb-6">
                Be the first to know when Starter subscriptions reopen.
              </p>
              <WaitlistForm tierName="Starter" tierId="tier1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
