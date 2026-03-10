import { ArrowLeft, Clock, Check, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { WaitlistForm } from '@/components/ui/custom/WaitlistForm';

export function Tier3() {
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6FA3]/20 text-[#FF6FA3] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="h-3 w-3" />
              Premium Experience
            </div>

            <h1 className="font-['Nunito'] font-black text-4xl sm:text-5xl text-white mb-4">
              Creator Plan
            </h1>

            <p className="text-xl text-[#B8C0FF] mb-6">
              The ultimate robotics experience. All three kits plus 1-on-1 support and exclusive perks.
            </p>

            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-5xl font-bold text-white">$179</span>
              <span className="text-[#9AA3C0]">/6 months</span>
            </div>
            <p className="text-[#00E5A8] font-medium mb-8">
              Save $55 compared to monthly
            </p>

            <div className="bg-[#2A2E5F] rounded-2xl p-6 mb-8">
              <h2 className="font-['Nunito'] font-bold text-lg text-white mb-4">
                What&apos;s included
              </h2>
              <ul className="space-y-3">
                {[
                  'Kit 01: Motion Lab',
                  'Kit 02: Sensor Station',
                  'Kit 03: Command Core',
                  '1-on-1 support session',
                  'Advanced project guides',
                  'Community access',
                  'Early access to new kits',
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

            <div className="bg-[#FF6FA3]/10 border border-[#FF6FA3]/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-[#FF6FA3]" />
                <h3 className="font-['Nunito'] font-bold text-lg text-[#FF6FA3]">
                  Limited availability
                </h3>
              </div>
              <p className="text-[#B8C0FF] text-sm">
                Creator subscriptions are limited to ensure we can provide 
                quality 1-on-1 support. Join the waitlist to secure your spot. 
                Expected wait time: 3-4 weeks.
              </p>
            </div>
          </div>

          {/* Right: Waitlist Form */}
          <div>
            <div className="bg-[#1B1D3D] border-2 border-[#FF6FA3]/30 rounded-3xl p-8">
              <h2 className="font-['Nunito'] font-bold text-2xl text-white mb-2">
                Join the Creator waitlist
              </h2>
              <p className="text-[#B8C0FF] mb-6">
                Secure your spot for the ultimate robotics experience.
              </p>
              <WaitlistForm tierName="Creator" tierId="tier3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
