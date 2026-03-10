import { Target, Heart, Lightbulb, Users } from 'lucide-react';
import { GlobalCTA } from '@/components/ui/custom/GlobalCTA';

export function About() {
  return (
    <div className="min-h-screen bg-[#FAFBFC] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-['Nunito'] font-black text-5xl sm:text-6xl text-[#1A1A2E] mb-6">
            About <span className="text-[#FF6B35]">ProtoMaker</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We&apos;re on a mission to make hardware engineering accessible to everyone.
          </p>
        </div>

        {/* Story Section - Updated Content */}
        <div className="bg-white rounded-3xl p-8 md:p-12 mb-12 border border-gray-100">
          <h2 className="font-['Nunito'] font-bold text-3xl text-[#1A1A2E] mb-6">
            Our Story
          </h2>
          <div className="space-y-4 text-gray-600">
            <p>
              ProtoMaker was founded by a group of engineering students who saw a gap in hardware innovation 
              in a world increasingly dominated by AI software. While thousands of courses and platforms teach 
              software and AI development, practical hardware engineering remains hidden behind niche communities 
              and expensive equipment.
            </p>
            <p>
              We believe that the ability to build, create, and understand the physical world through engineering 
              is a fundamental skill that should be accessible to everyone—not just those with access to university 
              labs or expensive maker spaces.
            </p>
            <p>
              ProtoMaker aims to lower the barrier of entry to hardware development by providing hands-on 
              engineering kits that teach real-world design, electronics, and mechanical systems. Each kit is 
              designed to give you practical experience with the same components and concepts used in professional 
              engineering.
            </p>
            <p>
              Our goal is simple: to make hardware innovation accessible to anyone who wants to build, experiment, 
              and create. Whether you&apos;re a student exploring STEM, a hobbyist looking to expand your skills, or 
              an aspiring engineer preparing for your career, ProtoMaker is here to help you turn your ideas into reality.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {[
            {
              icon: Target,
              title: 'Real Learning',
              description: 'Every kit teaches genuine engineering skills that build on each other, designed by engineers who use these skills every day.',
              color: '#FF6B35',
            },
            {
              icon: Heart,
              title: 'Hands-On First',
              description: 'We believe you learn best by doing. Every kit includes real components, not simulations or simplified versions.',
              color: '#FFD23F',
            },
            {
              icon: Lightbulb,
              title: 'Creative Freedom',
              description: 'We provide the tools and guidance—you bring the imagination. Each kit is a starting point for your own creations.',
              color: '#3B82F6',
            },
            {
              icon: Users,
              title: 'Community Driven',
              description: 'Join a community of makers, share your projects, and learn from others who are passionate about building.',
              color: '#10B981',
            },
          ].map((value) => (
            <div key={value.title} className="bg-white rounded-2xl p-6 border border-gray-100">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${value.color}15` }}
              >
                <value.icon className="h-6 w-6" style={{ color: value.color }} />
              </div>
              <h3 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-2">
                {value.title}
              </h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-[#FF6B35]/10 to-[#FFD23F]/10 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '12+', label: 'Monthly Builds' },
              { value: '100+', label: 'Engineering Concepts' },
              { value: '3', label: 'Skill Levels' },
              { value: '∞', label: 'Possibilities' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-['Nunito'] font-black text-4xl text-[#1A1A2E] mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <GlobalCTA />
    </div>
  );
}
