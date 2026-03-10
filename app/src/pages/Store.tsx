import { useNavigate } from 'react-router-dom';
import { Package, Star, Check, Wrench, Cpu, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlobalCTA } from '@/components/ui/custom/GlobalCTA';

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  features: string[];
  difficulty?: number;
  status: 'available' | 'coming-soon';
}

const products: Product[] = [
  {
    id: 'toolkit-tier3',
    name: 'ProtoMaker Toolkit (Tier 3 Companion)',
    price: 80,
    description: 'Advanced toolset for serious builders. Everything you need for Innovator-level projects.',
    image: '/images/toolkit-tier3.jpg',
    features: [
      'Precision screwdriver set',
      'Wire stripper & cutter',
      'Multimeter for testing',
      'Breadboard jumper wires',
      'Storage case included',
    ],
    difficulty: 4,
    status: 'coming-soon',
  },
];

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <div className="aspect-[4/3] bg-gradient-to-br from-[#FFF0E6] to-[#FFF9E6] flex items-center justify-center">
        <div className="text-center p-6">
          <Package className="h-16 w-16 text-[#FF6B35] mx-auto mb-3" />
          <p className="text-sm text-gray-500">{product.image}</p>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E]">
            {product.name}
          </h3>
          {product.status === 'coming-soon' && (
            <span className="inline-flex items-center px-2 py-1 rounded-full bg-[#FFD23F]/20 text-[#B45309] text-xs font-medium">
              Coming soon
            </span>
          )}
        </div>

        <p className="text-gray-600 text-sm mb-4">
          {product.description}
        </p>

        {/* Difficulty Rating */}
        {product.difficulty && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm text-gray-500">Difficulty:</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < product.difficulty!
                      ? 'fill-[#FFD23F] text-[#FFD23F]'
                      : 'text-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <ul className="space-y-2 mb-6">
          {product.features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
              <Check className="h-4 w-4 text-[#10B981] flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <span className="text-2xl font-bold text-[#1A1A2E]">${product.price}</span>
          </div>
          {product.status === 'coming-soon' ? (
            <Button
              disabled
              className="bg-gray-200 text-gray-500 cursor-not-allowed font-['Space_Grotesk'] font-semibold uppercase tracking-wider"
            >
              Coming soon
            </Button>
          ) : (
            <Button className="bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider">
              Add to Cart
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export function Store() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAFBFC] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-['Nunito'] font-black text-5xl sm:text-6xl text-[#1A1A2E] mb-4">
            ProtoMaker <span className="text-[#FF6B35]">Store</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tools, add-ons, and extras to enhance your robotics journey.
          </p>
        </div>

        {/* Value Props */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
            <Wrench className="h-6 w-6 text-[#FF6B35] mx-auto mb-2" />
            <p className="text-sm font-medium text-[#1A1A2E]">Quality Tools</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
            <Cpu className="h-6 w-6 text-[#3B82F6] mx-auto mb-2" />
            <p className="text-sm font-medium text-[#1A1A2E]">Extra Components</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
            <Shield className="h-6 w-6 text-[#10B981] mx-auto mb-2" />
            <p className="text-sm font-medium text-[#1A1A2E]">Warranty Included</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
            <Package className="h-6 w-6 text-[#FFD23F] mx-auto mb-2" />
            <p className="text-sm font-medium text-[#1A1A2E]">Free Shipping $50+</p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          
          {/* Placeholder for future products */}
          <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center p-8">
            <div className="text-center">
              <Package className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 font-medium">More products coming soon</p>
              <p className="text-gray-400 text-sm mt-1">
                Extra sensors, motors, and accessories
              </p>
            </div>
          </div>
        </div>

        {/* Coming Soon Notice */}
        <div className="bg-[#FFF9E6] rounded-2xl p-8 text-center border border-[#FFD23F]/30">
          <h2 className="font-['Nunito'] font-bold text-2xl text-[#1A1A2E] mb-3">
            More tools and add-ons coming soon
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-6">
            We&apos;re working on expanding our store with additional sensors, motors, 
            replacement parts, and accessories to support your builds.
          </p>
          <Button
            onClick={() => navigate('/pricing')}
            className="bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider"
          >
            View Subscription Plans
          </Button>
        </div>
      </div>

      <GlobalCTA />
    </div>
  );
}
