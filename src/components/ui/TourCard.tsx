"use client";

import { useState } from "react";
import Link from "next/link";
import { useCurrency } from "@/lib/currency-context";
import InquiryModal from "./InquiryModal";

interface TourCardProps {
  tour: {
    id: string;
    title: string;
    slug: string;
    shortDesc: string;
    coverImage: string;
    duration: string;
    difficulty: string;
    luxuryLevel: string;
    pricePKR: number;
    priceUSD: number;
    priceEUR: number;
    location: string;
    maxGroupSize: number;
  };
}

export default function TourCard({ tour }: TourCardProps) {
  const [showInquiry, setShowInquiry] = useState(false);
  const { formatPrice } = useCurrency();

  const difficultyColor: Record<string, string> = {
    Easy: "bg-green-100 text-green-700",
    Moderate: "bg-yellow-100 text-yellow-700",
    Challenging: "bg-orange-100 text-orange-700",
    Extreme: "bg-red-100 text-red-700",
  };

  const luxuryColor: Record<string, string> = {
    Standard: "bg-stone-100 text-stone-700",
    Premium: "bg-mountain-100 text-mountain-700",
    Luxury: "bg-earth-100 text-earth-700",
    "Ultra-Luxury": "bg-gold-100 text-gold-700",
  };

  return (
    <>
      <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100">
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url(${tour.coverImage || "/images/placeholder-tour.jpg"})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${luxuryColor[tour.luxuryLevel] || "bg-stone-100 text-stone-700"}`}>
              {tour.luxuryLevel}
            </span>
            <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${difficultyColor[tour.difficulty] || "bg-stone-100 text-stone-700"}`}>
              {tour.difficulty}
            </span>
          </div>

          {/* Price Badge */}
          <div className="absolute bottom-4 right-4">
            <div className="glass-dark px-4 py-2 rounded-xl">
              <span className="text-xs text-stone-300">From</span>
              <p className="text-white font-bold text-lg leading-tight">
                {formatPrice(tour.pricePKR, tour.priceUSD, tour.priceEUR)}
              </p>
            </div>
          </div>

          {/* Duration */}
          <div className="absolute bottom-4 left-4 flex items-center space-x-1.5 text-white">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium">{tour.duration}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center space-x-2 text-stone-400 text-sm mb-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{tour.location}</span>
          </div>

          <h3 className="font-serif text-xl font-bold text-stone-900 mb-2 group-hover:text-mountain-600 transition-colors">
            {tour.title}
          </h3>

          <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">
            {tour.shortDesc}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-stone-100">
            <div className="flex items-center space-x-1 text-stone-400 text-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Max {tour.maxGroupSize}</span>
            </div>

            <div className="flex items-center space-x-2">
              <Link
                href={`/tours/${tour.slug}`}
                className="text-sm font-medium text-mountain-600 hover:text-mountain-700 transition-colors"
              >
                View Details →
              </Link>
            </div>
          </div>

          <button
            onClick={() => setShowInquiry(true)}
            className="w-full mt-4 py-3 bg-stone-900 text-white text-sm font-medium rounded-xl hover:bg-stone-800 transition-colors"
          >
            Inquire Now
          </button>
        </div>
      </div>

      <InquiryModal
        isOpen={showInquiry}
        onClose={() => setShowInquiry(false)}
        type="tour"
        itemName={tour.title}
        itemId={tour.id}
      />
    </>
  );
}
