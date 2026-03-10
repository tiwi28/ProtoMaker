import { faqs } from '@/data/kits';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Mail, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { GlobalCTA } from '@/components/ui/custom/GlobalCTA';

export function FAQ() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAFBFC] pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-['Nunito'] font-black text-5xl sm:text-6xl text-[#1A1A2E] mb-4">
            Questions <span className="text-[#FF6B35]">answered</span>
          </h1>
          <p className="text-xl text-gray-600">
            Everything you need to know about ProtoMaker
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="mb-12">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-white rounded-2xl border border-gray-100 px-6"
              >
                <AccordionTrigger className="text-[#1A1A2E] text-left hover:no-underline py-5 text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Still have questions */}
        <div className="bg-white rounded-3xl p-8 text-center border border-gray-100">
          <h2 className="font-['Nunito'] font-bold text-2xl text-[#1A1A2E] mb-4">
            Still have questions?
          </h2>
          <p className="text-gray-600 mb-6">
            We&apos;re here to help. Reach out and we&apos;ll get back to you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/contact')}
              className="bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider"
            >
              <Mail className="mr-2 h-4 w-4" />
              Contact Us
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open('#', '_blank')}
              className="border-2 border-gray-200 text-[#1A1A2E] hover:bg-gray-50"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Live Chat
            </Button>
          </div>
        </div>
      </div>

      <GlobalCTA />
    </div>
  );
}
