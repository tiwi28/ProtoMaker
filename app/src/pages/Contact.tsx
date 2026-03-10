import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { GlobalCTA } from '@/components/ui/custom/GlobalCTA';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('Contact form submission:', {
      ...formData,
      submittedAt: new Date().toISOString(),
    });

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#FAFBFC] pt-24 pb-16">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl p-12 border border-gray-100">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#10B981]/10 flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-[#10B981]" />
            </div>
            <h1 className="font-['Nunito'] font-bold text-3xl text-[#1A1A2E] mb-4">
              Message sent!
            </h1>
            <p className="text-gray-600 mb-8">
              Thanks for reaching out, {formData.name}. We&apos;ll get back to you at{' '}
              <span className="text-[#FF6B35]">{formData.email}</span> within 24 hours.
            </p>
            <Button
              onClick={() => {
                setIsSuccess(false);
                setFormData({ name: '', email: '', subject: '', message: '' });
              }}
              className="bg-[#FF6B35] text-white hover:bg-[#e55a2b]"
            >
              Send another message
            </Button>
          </div>
        </div>
        <GlobalCTA />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFBFC] pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-['Nunito'] font-black text-5xl sm:text-6xl text-[#1A1A2E] mb-4">
            Get in <span className="text-[#FF6B35]">touch</span>
          </h1>
          <p className="text-xl text-gray-600">
            We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center mb-4">
                <Mail className="h-6 w-6 text-[#FF6B35]" />
              </div>
              <h3 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E] mb-2">
                Email
              </h3>
              <p className="text-gray-500 text-sm mb-2">
                For general inquiries
              </p>
              <a
                href="mailto:hello@protomaker.io"
                className="text-[#FF6B35] hover:underline"
              >
                hello@protomaker.io
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center mb-4">
                <Phone className="h-6 w-6 text-[#3B82F6]" />
              </div>
              <h3 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E] mb-2">
                Phone
              </h3>
              <p className="text-gray-500 text-sm mb-2">
                Mon-Fri, 9am-5pm PT
              </p>
              <a
                href="tel:+1-555-PROTO-123"
                className="text-[#3B82F6] hover:underline"
              >
                (555) PROTO-123
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-[#10B981]" />
              </div>
              <h3 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E] mb-2">
                Address
              </h3>
              <p className="text-gray-500 text-sm">
                123 Innovation Drive<br />
                San Francisco, CA 94102
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-8 border border-gray-100"
            >
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <Label htmlFor="name" className="text-gray-700 mb-2 block">
                    Your Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="Sarah Johnson"
                    required
                    className="bg-white border-2 border-gray-200 text-[#1A1A2E] placeholder:text-gray-400 focus:border-[#FF6B35] focus:ring-0"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-gray-700 mb-2 block">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="parent@example.com"
                    required
                    className="bg-white border-2 border-gray-200 text-[#1A1A2E] placeholder:text-gray-400 focus:border-[#FF6B35] focus:ring-0"
                  />
                </div>
              </div>

              <div className="mb-6">
                <Label htmlFor="subject" className="text-gray-700 mb-2 block">
                  Subject
                </Label>
                <Input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange('subject')}
                  placeholder="How do I..."
                  required
                  className="bg-white border-2 border-gray-200 text-[#1A1A2E] placeholder:text-gray-400 focus:border-[#FF6B35] focus:ring-0"
                />
              </div>

              <div className="mb-6">
                <Label htmlFor="message" className="text-gray-700 mb-2 block">
                  Message
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={handleChange('message')}
                  placeholder="Tell us how we can help..."
                  required
                  rows={6}
                  className="bg-white border-2 border-gray-200 text-[#1A1A2E] placeholder:text-gray-400 focus:border-[#FF6B35] focus:ring-0 resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-14"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <GlobalCTA />
    </div>
  );
}
