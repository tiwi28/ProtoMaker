import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Play, Star, Zap, Shield, Cog, Cpu, Wrench, BookOpen, Users, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Robot3D } from '@/components/ui/custom/Robot3D';
import { faqs, testimonials } from '@/data/kits';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { GlobalCTA } from '@/components/ui/custom/GlobalCTA';

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Hero Section */}
      <section className="relative min-h-screen pt-16 flex items-center overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-32 left-10 w-40 h-1 bg-[#FFD23F] rounded-full opacity-60" />
          <div className="absolute top-48 right-20 w-32 h-1 bg-[#FF6B35] rounded-full opacity-60" />
          <div className="absolute bottom-40 right-10 w-24 h-1 bg-[#3B82F6] rounded-full opacity-60" />
          <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-[#FF6B35] rounded-full opacity-40" />
          <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-[#FFD23F] rounded-full opacity-40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF0E6] border border-[#FF6B35]/20 mb-6">
                <Star className="h-4 w-4 text-[#FF6B35]" />
                <span className="text-sm text-[#1A1A2E]">New builds every month</span>
              </div>

              <h1 className="font-['Nunito'] font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A2E] leading-tight mb-4">
                Build real robots with{' '}
                <span className="text-[#FF6B35]">real engineering.</span>
              </h1>

              <p className="text-lg text-gray-600 mb-6 max-w-xl mx-auto lg:mx-0">
                ProtoMaker delivers monthly robotics kits with actual engineering components. 
                Kids build, code, and learn through hands-on projects that grow with them.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-6">
                <Button
                  onClick={() => navigate('/pricing')}
                  size="lg"
                  className="bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-12 px-6"
                >
                  Start Building
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    const el = document.getElementById('how-it-works');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="border-2 border-gray-200 text-[#1A1A2E] hover:bg-gray-50 h-12 px-6"
                >
                  <Play className="mr-2 h-5 w-5" />
                  See How It Works
                </Button>
              </div>

              {/* Credibility Strip */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#10B981]" />
                  Used in robotics camps
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#10B981]" />
                  Real engineering components
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#10B981]" />
                  Guided build system
                </span>
              </div>
            </div>

            {/* Right: 3D Robot */}
            <div className="relative">
              <Robot3D className="w-full max-w-lg mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-['Nunito'] font-bold text-3xl sm:text-4xl text-[#1A1A2E] mb-3">
              How ProtoMaker works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From subscription to real-world creation in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Subscribe',
                description: 'Kits ship on the 1st of every month. You will receive an email notification with tracking when your kit ships.',
                color: '#FF6B35',
                image: '/images/step-1-subscribe.jpg',
              },
              {
                step: '02',
                title: 'Build',
                description: 'Kids follow step-by-step interactive 3D instructions using our learning platform. AI help coming soon.',
                color: '#FFD23F',
                image: '/images/step-2-build.jpg',
              },
              {
                step: '03',
                title: 'Learn + Play',
                description: 'Kids interact with the real world using their builds. Hands-on learning with tangible engineering challenges.',
                color: '#3B82F6',
                image: '/images/step-3-learn.jpg',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative bg-[#FAFBFC] rounded-2xl overflow-hidden border border-gray-100"
              >
                {/* Image placeholder */}
                <div className="aspect-[16/10] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div 
                      className="w-16 h-16 mx-auto mb-2 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${item.color}20` }}
                    >
                      <span className="text-2xl font-bold" style={{ color: item.color }}>{item.step}</span>
                    </div>
                    <p className="text-xs text-gray-400">{item.image}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <span
                    className="inline-block font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider mb-2 px-2 py-1 rounded"
                    style={{ backgroundColor: `${item.color}15`, color: item.color }}
                  >
                    Step {item.step}
                  </span>
                  <h3 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kit Gallery Section */}
      <section className="py-20 bg-[#FAFBFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-['Nunito'] font-bold text-3xl sm:text-4xl text-[#1A1A2E] mb-3">
              Explore Our Kits
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Preview the exciting projects you&apos;ll build with ProtoMaker
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Motion Lab',
                tier: 'Starter',
                description: 'Build your first roaming robot and learn motion control basics.',
                color: '#10B981',
                icon: '🤖',
              },
              {
                name: 'Sensor Station',
                tier: 'Builder',
                description: 'Add ultrasonic and light sensors to create an autonomous robot.',
                color: '#FF6B35',
                icon: '🔍',
              },
              {
                name: 'Command Core',
                tier: 'Builder',
                description: 'Master microcontrollers and build custom control systems.',
                color: '#FF6B35',
                icon: '⚡',
              },
              {
                name: 'Circuit Forge',
                tier: 'Builder',
                description: 'Design and build your own custom circuits from scratch.',
                color: '#FF6B35',
                icon: '🔧',
              },
              {
                name: 'Mech Workshop',
                tier: 'Innovator',
                description: 'Advanced mechanical systems and precision engineering.',
                color: '#3B82F6',
                icon: '⚙️',
              },
              {
                name: 'Innovation Lab',
                tier: 'Innovator',
                description: 'Create your own unique projects with full component access.',
                color: '#3B82F6',
                icon: '🚀',
              },
            ].map((kit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow"
              >
                {/* Kit Preview Placeholder */}
                <div 
                  className="aspect-[4/3] flex items-center justify-center"
                  style={{ backgroundColor: `${kit.color}10` }}
                >
                  <div className="text-center">
                    <span className="text-6xl">{kit.icon}</span>
                    <p className="text-xs text-gray-400 mt-2">3D Preview Placeholder</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span 
                      className="px-2 py-1 rounded text-xs font-medium"
                      style={{ backgroundColor: `${kit.color}15`, color: kit.color }}
                    >
                      {kit.tier}
                    </span>
                  </div>
                  <h3 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E] mb-2">
                    {kit.name}
                  </h3>
                  <p className="text-gray-600 text-sm">{kit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why ProtoMaker Section - Parent Pain Points */}
      <section className="py-20 bg-[#FAFBFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-['Nunito'] font-bold text-3xl sm:text-4xl text-[#1A1A2E] mb-3">
              Why <span className="text-[#FF6B35]">ProtoMaker</span>?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We solve the real problems parents face when trying to get their kids into robotics
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Card 1: The Problem with Traditional Options */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                  <X className="h-6 w-6 text-red-500" />
                </div>
                <h3 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E]">
                  The problem with traditional options
                </h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl bg-gray-100 flex-shrink-0 flex items-center justify-center">
                    <span className="text-xs text-gray-400 text-center px-2">/images/crowded-class.jpg</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A1A2E] mb-1">In-person camps</h4>
                    <p className="text-sm text-gray-600">Low individual attention with crowded student-to-instructor ratios. Kids often get left behind.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl bg-gray-100 flex-shrink-0 flex items-center justify-center">
                    <span className="text-xs text-gray-400 text-center px-2">/images/expensive-program.jpg</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A1A2E] mb-1">Premium programs</h4>
                    <p className="text-sm text-gray-600">Cost $500–$700+ per month, making quality STEM education inaccessible for most families.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl bg-gray-100 flex-shrink-0 flex items-center justify-center">
                    <span className="text-xs text-gray-400 text-center px-2">/images/toy-kit.jpg</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A1A2E] mb-1">Cheap subscription kits</h4>
                    <p className="text-sm text-gray-600">Low quality toy-like parts that do not teach real engineering skills.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: The ProtoMaker Solution */}
            <div className="bg-gradient-to-br from-[#FF6B35] via-[#FF6B35] to-[#FF8F5A] rounded-3xl p-8 text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/25 flex items-center justify-center">
                  <Check className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-['Nunito'] font-bold text-xl">
                  The ProtoMaker solution
                </h3>
              </div>
              
              <div className="space-y-4">
                {[
                  { icon: Cog, text: 'Real materials: aluminum, acrylic, 3D printed parts' },
                  { icon: Cpu, text: 'Real microcontrollers used in professional industry' },
                  { icon: Wrench, text: 'Real mechanisms that teach actual engineering' },
                  { icon: BookOpen, text: 'Guided interactive platform with progressive curriculum' },
                  { icon: Users, text: 'Built for families—learn at your own pace at home' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/25 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <span className="text-white text-sm font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-white/30">
                <p className="text-white text-sm">
                  Starting at just <span className="font-bold text-white">$39/month</span>—a fraction of premium programs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitor Comparison Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-['Nunito'] font-bold text-3xl sm:text-4xl text-[#1A1A2E] mb-3">
              How we compare
            </h2>
            <p className="text-lg text-gray-600">
              See why families choose ProtoMaker
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            {/* Header */}
            <div className="grid grid-cols-4 gap-4 p-4 border-b border-gray-100 bg-[#FAFBFC]">
              <div className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-gray-400">
                Feature
              </div>
              <div className="text-center font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-[#FF6B35]">
                ProtoMaker
              </div>
              <div className="text-center font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-gray-500">
                Typical Camps
              </div>
              <div className="text-center font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-gray-500">
                Cheap Kits
              </div>
            </div>

            {/* Rows */}
            {[
              { feature: 'Real materials (aluminum/acrylic)', proto: true, camps: 'sometimes', kits: false },
              { feature: 'Industry-standard microcontrollers', proto: true, camps: false, kits: false },
              { feature: 'Real mechanisms & engineering', proto: true, camps: true, kits: false },
              { feature: 'Interactive 3D instructions', proto: true, camps: false, kits: false },
              { feature: 'Progressive curriculum', proto: true, camps: false, kits: false },
              { feature: 'Learn at home, own pace', proto: true, camps: false, kits: true },
              { feature: 'Individual attention', proto: true, camps: 'sometimes', kits: true },
              { feature: 'Monthly cost', proto: '$39-69', camps: '$500-700+', kits: '$20-40' },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 p-4 border-b border-gray-100 last:border-b-0 items-center">
                <div className="text-gray-600 text-sm">{row.feature}</div>
                <div className="text-center bg-[#FFF0E6] -my-4 py-4">
                  {typeof row.proto === 'boolean' ? (
                    row.proto ? (
                      <Check className="h-5 w-5 text-[#10B981] mx-auto" />
                    ) : (
                      <X className="h-5 w-5 text-red-400 mx-auto" />
                    )
                  ) : (
                    <span className="text-sm font-medium text-[#FF6B35]">{row.proto}</span>
                  )}
                </div>
                <div className="text-center">
                  {typeof row.camps === 'boolean' ? (
                    row.camps ? (
                      <Check className="h-5 w-5 text-[#10B981] mx-auto" />
                    ) : (
                      <X className="h-5 w-5 text-red-400 mx-auto" />
                    )
                  ) : (
                    <span className="text-sm text-gray-500">{row.camps}</span>
                  )}
                </div>
                <div className="text-center">
                  {typeof row.kits === 'boolean' ? (
                    row.kits ? (
                      <Check className="h-5 w-5 text-[#10B981] mx-auto" />
                    ) : (
                      <X className="h-5 w-5 text-red-400 mx-auto" />
                    )
                  ) : (
                    <span className="text-sm text-gray-500">{row.kits}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Messaging Section */}
      <section className="py-20 bg-[#FAFBFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#1A1A2E] to-[#2d2d44] rounded-3xl p-8 lg:p-12 text-white">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-['Nunito'] font-bold text-3xl sm:text-4xl mb-4">
                  An ongoing ecosystem of <span className="text-[#FFD23F]">monthly builds</span>
                </h2>
                <p className="text-gray-300 mb-6">
                  ProtoMaker is not just a few kits—it is a progressive learning system with new 
                  engineering challenges every month. Your child builds real skills over time.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 rounded-full bg-white/10 text-sm">New builds monthly</span>
                  <span className="px-4 py-2 rounded-full bg-white/10 text-sm">Progressive curriculum</span>
                  <span className="px-4 py-2 rounded-full bg-white/10 text-sm">Long-term learning</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold text-[#FFD23F] mb-1">12+</div>
                  <div className="text-sm text-gray-400">Builds per year</div>
                </div>
                <div className="bg-white/5 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold text-[#FF6B35] mb-1">100+</div>
                  <div className="text-sm text-gray-400">Engineering concepts</div>
                </div>
                <div className="bg-white/5 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold text-[#3B82F6] mb-1">3</div>
                  <div className="text-sm text-gray-400">Skill levels</div>
                </div>
                <div className="bg-white/5 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold text-[#10B981] mb-1">∞</div>
                  <div className="text-sm text-gray-400">Possibilities</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-['Nunito'] font-bold text-3xl sm:text-4xl text-[#1A1A2E] mb-3">
              Choose your plan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Flexible options for every family. All plans include free shipping.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
            {[
              {
                name: 'Starter',
                price: 39,
                ages: 'Recommended ages 5-8',
                description: 'Perfect for young makers',
                features: ['Monthly beginner builds', '3D instructions', 'Email support'],
                cta: 'Join Waitlist',
                waitlist: true,
                available: false,
                color: '#10B981',
                href: '/plan/starter',
              },
              {
                name: 'Builder',
                price: 49,
                ages: 'Recommended ages 8-13',
                description: 'Most popular',
                features: ['Monthly intermediate builds', 'AI assistant', 'Parent dashboard', 'Priority support'],
                cta: 'Subscribe Now',
                waitlist: false,
                available: true,
                popular: true,
                color: '#FF6B35',
                href: '/plan/builder',
              },
              {
                name: 'Innovator',
                price: 69,
                ages: 'Recommended ages 13+',
                description: 'For serious engineers',
                features: ['Monthly advanced builds', 'Full component access', 'Community challenges', 'Early access'],
                cta: 'Join Waitlist',
                waitlist: true,
                available: false,
                color: '#3B82F6',
                href: '/plan/innovator',
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`
                  relative rounded-2xl p-6 flex flex-col
                  ${tier.popular 
                    ? 'bg-white border-2 border-[#FF6B35] shadow-lg transform md:-translate-y-2' 
                    : 'bg-white border border-gray-100'
                  }
                `}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[#FF6B35] text-white font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-4">
                  <div className="flex justify-center gap-2 mb-2">
                    <span 
                      className="inline-block px-2 py-1 rounded text-xs font-medium"
                      style={{ backgroundColor: `${tier.color}15`, color: tier.color }}
                    >
                      {tier.ages}
                    </span>
                    {!tier.available && (
                      <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-500">
                        Waitlist Only
                      </span>
                    )}
                  </div>
                  <h3 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E]">{tier.name}</h3>
                  <div className="flex items-baseline justify-center gap-1 mt-1">
                    <span className="text-3xl font-bold text-[#1A1A2E]">${tier.price}</span>
                    <span className="text-gray-500 text-sm">/month</span>
                  </div>
                  <p className="text-gray-500 text-sm mt-1">{tier.description}</p>
                </div>

                <ul className="space-y-2 mb-6 flex-grow">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <Check className="h-4 w-4 text-[#10B981] mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="space-y-2">
                  <Button
                    onClick={() => navigate(tier.waitlist ? tier.href : '/checkout/builder')}
                    variant={tier.waitlist ? 'outline' : 'default'}
                    className={`
                      w-full font-['Space_Grotesk'] font-semibold uppercase tracking-wider
                      ${tier.waitlist 
                        ? 'border-gray-200 text-[#1A1A2E] hover:bg-gray-50' 
                        : 'bg-[#FF6B35] text-white hover:bg-[#e55a2b]'
                      }
                    `}
                  >
                    {tier.cta}
                  </Button>
                  <Button
                    onClick={() => navigate(tier.href)}
                    variant="ghost"
                    className="w-full text-gray-500 hover:text-[#1A1A2E]"
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              onClick={() => navigate('/pricing')}
              variant="outline"
              className="border-gray-200 text-[#1A1A2E] hover:bg-gray-50"
            >
              Compare all plans
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-[#FAFBFC] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Kid-safe parts',
                description: 'Rounded edges, non-toxic materials, and no soldering required.',
              },
              {
                icon: BookOpen,
                title: 'Step-by-step guidance',
                description: 'Interactive 3D instructions plus AI assistant support.',
              },
              {
                icon: Zap,
                title: 'Cancel anytime',
                description: 'No long-term commitment. Pause or stop easily from your account.',
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center">
                  <item.icon className="h-6 w-6 text-[#FF6B35]" />
                </div>
                <h3 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E] mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-['Nunito'] font-bold text-3xl sm:text-4xl text-[#1A1A2E] mb-3">
              What families say
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="bg-[#FAFBFC] rounded-2xl p-6 border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-[#FFD23F] text-[#FFD23F]" />
                  ))}
                </div>
                <p className="text-[#1A1A2E] mb-4 text-sm leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FF6B35] flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <p className="text-[#1A1A2E] font-medium text-sm">{testimonial.author}</p>
                    <p className="text-gray-500 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#FAFBFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-['Nunito'] font-bold text-3xl sm:text-4xl text-[#1A1A2E] mb-3">
              Questions answered
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.slice(0, 4).map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-white rounded-xl border border-gray-100 px-4"
              >
                <AccordionTrigger className="text-[#1A1A2E] text-left hover:no-underline py-4 text-sm">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-4 text-sm">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-8">
            <Button
              onClick={() => navigate('/faq')}
              variant="outline"
              className="border-gray-200 text-[#1A1A2E] hover:bg-gray-50"
            >
              View all FAQs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <GlobalCTA />
    </div>
  );
}
