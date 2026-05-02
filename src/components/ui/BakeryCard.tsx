"use client";

import { useCurrency } from "@/lib/currency-context";

interface BakeryCardProps {
  item: {
    id: string;
    name: string;
    slug: string;
    description: string;
    category: string;
    coverImage: string;
    pricePKR: number;
    priceUSD: number;
    priceEUR: number;
    available: boolean;
    featured: boolean;
  };
}

export default function BakeryCard({ item }: BakeryCardProps) {
  const { formatPrice } = useCurrency();

  return (
    <div className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100 ${!item.available ? "opacity-60" : ""}`}>
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${item.coverImage || "/images/placeholder-bakery.jpg"})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-white/90 text-stone-700">
            {item.category}
          </span>
        </div>

        {/* Featured Badge */}
        {item.featured && (
          <div className="absolute top-4 right-4">
            <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-gold-100 text-gold-700 flex items-center space-x-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span>Featured</span>
            </span>
          </div>
        )}

        {/* Unavailable overlay */}
        {!item.available && (
          <div className="absolute inset-0 bg-stone-900/50 flex items-center justify-center">
            <span className="px-4 py-2 bg-stone-900 text-white text-sm font-medium rounded-lg">
              Currently Unavailable
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-serif text-lg font-bold text-stone-900 mb-1 group-hover:text-earth-600 transition-colors">
          {item.name}
        </h3>

        <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {item.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
          <div>
            <span className="text-xs text-stone-400">Price</span>
            <p className="font-bold text-lg text-stone-900">
              {formatPrice(item.pricePKR, item.priceUSD, item.priceEUR)}
            </p>
          </div>
          {item.available && (
            <div className="flex items-center space-x-1 text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-xs font-medium">Available</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
