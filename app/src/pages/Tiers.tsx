import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pricingTiers } from '@/data/kits';

export function Tiers() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#1B1D3D] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-['Nunito'] font-black text-5xl sm:text-6xl text-white mb-4">
            Pick a plan
          </h1>
          <p className="text-xl text-[#B8C0FF] max-w-2xl mx-auto">
            Flexible options for every family. All plans include free shipping and cancel anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={`
                relative rounded-3xl p-8 flex flex-col
                ${tier.popular
                  ? 'bg-white border-4 border-[#F6B93B] transform md:-translate-y-4'
                  : 'bg-[#2A2E5F] border-2 border-[#3A3E6F]'
                }
              `}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#F6B93B] text-[#1B1D3D] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider px-4 py-1 rounded-full flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h2 className={`font-['Nunito'] font-bold text-2xl mb-2 ${tier.popular ? 'text-[#1B1D3D]' : 'text-white'}`}>
                  {tier.name}
                </h2>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className={`text-5xl font-bold ${tier.popular ? 'text-[#1B1D3D]' : 'text-white'}`}>
                    ${tier.price}
                  </span>
                </div>
                <p className={`text-sm ${tier.popular ? 'text-[#1B1D3D]/60' : 'text-[#9AA3C0]'}`}>
                  per {tier.interval}
                </p>
                <p className={`text-sm mt-3 ${tier.popular ? 'text-[#1B1D3D]/70' : 'text-[#B8C0FF]'}`}>
                  {tier.description}
                </p>
              </div>

              <div className="flex-grow">
                <p className={`font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider mb-4 ${tier.popular ? 'text-[#1B1D3D]/60' : 'text-[#9AA3C0]'}`}>
                  What&apos;s included
                </p>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className={`flex items-start gap-3 text-sm ${tier.popular ? 'text-[#1B1D3D]/80' : 'text-[#B8C0FF]'}`}>
                      <Check className={`h-5 w-5 mt-0 flex-shrink-0 ${tier.popular ? 'text-[#00E5A8]' : 'text-[#F6B93B]'}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                onClick={() => navigate(`/tier-${tier.id.slice(-1)}`)}
                className={`
                  w-full font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-14
                  ${tier.popular
                    ? 'bg-[#F6B93B] text-[#1B1D3D] hover:bg-[#F6B93B]/90'
                    : 'bg-transparent border-2 border-white text-white hover:bg-white/10'
                  }
                `}
              >
                {tier.cta}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto">
          <h2 className="font-['Nunito'] font-bold text-2xl text-white text-center mb-8">
            Compare plans
          </h2>
          
          <div className="bg-[#2A2E5F] rounded-3xl overflow-hidden">
            <div className="grid grid-cols-4 gap-4 p-6 border-b border-[#3A3E6F]">
              <div className="font-['Space_Grotesk'] text-sm font-semibold uppercase tracking-wider text-[#9AA3C0]">
                Feature
              </div>
              <div className="text-center font-['Space_Grotesk'] text-sm font-semibold uppercase tracking-wider text-white">
                Starter
              </div>
              <div className="text-center font-['Space_Grotesk'] text-sm font-semibold uppercase tracking-wider text-[#F6B93B]">
                Learner
              </div>
              <div className="text-center font-['Space_Grotesk'] text-sm font-semibold uppercase tracking-wider text-white">
                Creator
              </div>
            </div>

            {[
              { feature: 'Kit 01: Motion Lab', starter: true, learner: true, creator: true },
              { feature: 'Kit 02: Sensor Station', starter: false, learner: true, creator: true },
              { feature: 'Kit 03: Command Core', starter: false, learner: false, creator: true },
              { feature: 'Step-by-step guides', starter: true, learner: true, creator: true },
              { feature: 'Learning app access', starter: true, learner: true, creator: true },
              { feature: 'Email support', starter: true, learner: true, creator: true },
              { feature: 'Priority support', starter: false, learner: true, creator: true },
              { feature: 'Parent dashboard', starter: false, learner: true, creator: true },
              { feature: 'Progress tracking', starter: false, learner: true, creator: true },
              { feature: 'Bonus challenges', starter: false, learner: true, creator: true },
              { feature: '1-on-1 support session', starter: false, learner: false, creator: true },
              { feature: 'Community access', starter: false, learner: false, creator: true },
              { feature: 'Early access to new kits', starter: false, learner: false, creator: true },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 p-4 border-b border-[#3A3E6F] last:border-b-0">
                <div className="text-[#B8C0FF] text-sm">{row.feature}</div>
                <div className="text-center">
                  {row.starter ? (
                    <Check className="h-5 w-5 text-[#00E5A8] mx-auto" />
                  ) : (
                    <span className="text-[#9AA3C0]">—</span>
                  )}
                </div>
                <div className="text-center bg-[#F6B93B]/10 -my-4 py-4">
                  {row.learner ? (
                    <Check className="h-5 w-5 text-[#00E5A8] mx-auto" />
                  ) : (
                    <span className="text-[#9AA3C0]">—</span>
                  )}
                </div>
                <div className="text-center">
                  {row.creator ? (
                    <Check className="h-5 w-5 text-[#00E5A8] mx-auto" />
                  ) : (
                    <span className="text-[#9AA3C0]">—</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Link */}
        <div className="text-center mt-12">
          <p className="text-[#B8C0FF]">
            Have questions?{' '}
            <button
              onClick={() => navigate('/faq')}
              className="text-[#F6B93B] hover:underline"
            >
              Check our FAQ
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
