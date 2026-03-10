import { CreditCard, Calendar, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSubscription } from '@/hooks/useSubscription';

export function Billing() {
  const { subscription, currentTierName } = useSubscription();

  // Mock billing history
  const billingHistory = [
    {
      id: 'inv-001',
      date: '2024-01-15',
      amount: 49.00,
      status: 'paid',
      description: 'Builder Plan - Monthly',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-['Nunito'] font-bold text-3xl text-[#1A1A2E] mb-2">
          Billing
        </h1>
        <p className="text-gray-500">
          Manage your subscription and payment methods.
        </p>
      </div>

      {/* Current Plan */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E]">
            Current Plan
          </h2>
          <span className="px-3 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider">
            Active
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-gray-100">
          <div>
            <p className="font-['Nunito'] font-bold text-2xl text-[#1A1A2E]">
              {currentTierName}
            </p>
            <p className="text-gray-500">
              ${subscription?.amount}/month, billed monthly
            </p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-gray-400 text-sm">Next billing date</p>
            <p className="text-[#1A1A2E]">
              {subscription?.nextBillingDate
                ? new Date(subscription.nextBillingDate).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })
                : 'February 15, 2024'
              }
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <Button
            onClick={() => alert('This would redirect to Stripe Customer Portal')}
            className="bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider"
          >
            Manage Subscription
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            onClick={() => alert('This would open cancellation flow')}
            className="border-gray-200 text-[#1A1A2E] hover:bg-gray-50"
          >
            Cancel Subscription
          </Button>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-6">
          Payment Method
        </h2>

        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
          <div className="w-12 h-8 bg-gradient-to-r from-[#1A1F71] to-[#1A1F71]/80 rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold">VISA</span>
          </div>
          <div className="flex-grow">
            <p className="text-[#1A1A2E]">•••• •••• •••• 4242</p>
            <p className="text-gray-400 text-sm">Expires 12/25</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => alert('This would open payment method update')}
            className="border-gray-200 text-[#1A1A2E] hover:bg-gray-50"
          >
            Update
          </Button>
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-6">
          Billing History
        </h2>

        {billingHistory.length > 0 ? (
          <div className="space-y-3">
            {billingHistory.map((invoice) => (
              <div
                key={invoice.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <p className="text-[#1A1A2E]">{invoice.description}</p>
                    <p className="text-gray-400 text-sm">
                      {new Date(invoice.date).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[#1A1A2E] font-semibold">
                    ${invoice.amount.toFixed(2)}
                  </span>
                  <span className="px-2 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] text-xs font-semibold uppercase">
                    {invoice.status}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => alert('This would download the invoice PDF')}
                    className="text-gray-400 hover:text-[#1A1A2E]"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <CreditCard className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No billing history yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
