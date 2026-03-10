import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function GlobalCTA() {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-[#FAFBFC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#FF6B35] to-[#FFD23F] rounded-3xl p-8 md:p-12 text-center">
          <h2 className="font-['Nunito'] font-bold text-3xl sm:text-4xl text-white mb-3">
            Ready to start building?
          </h2>
          <p className="text-white/80 text-lg mb-6 max-w-xl mx-auto">
            Join thousands of families discovering the joy of real engineering.
          </p>
          <Button
            onClick={() => navigate('/pricing')}
            size="lg"
            className="bg-white text-[#FF6B35] hover:bg-gray-100 font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-12 px-8"
          >
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
