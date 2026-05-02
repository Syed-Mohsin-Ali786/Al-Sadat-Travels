"use client";

import { useState } from "react";
import { useCurrency } from "@/lib/currency-context";
import InquiryModal from "./InquiryModal";

interface VehicleCardProps {
  vehicle: {
    id: string;
    name: string;
    slug: string;
    brand: string;
    model: string;
    year: number;
    type: string;
    description: string;
    features: string;
    coverImage: string;
    pricePerDayPKR: number;
    pricePerDayUSD: number;
    pricePerDayEUR: number;
    seats: number;
    availableForRental: boolean;
    packageOnly: boolean;
  };
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const [showInquiry, setShowInquiry] = useState(false);
  const { formatPrice } = useCurrency();
  const features: string[] = JSON.parse(vehicle.features || "[]");

  return (
    <>
      <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url(${vehicle.coverImage || "/images/placeholder-vehicle.jpg"})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-white/90 text-stone-700">
              {vehicle.type}
            </span>
            {vehicle.packageOnly && (
              <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-earth-100 text-earth-700">
                Package Only
              </span>
            )}
          </div>

          {/* Seats */}
          <div className="absolute bottom-4 left-4 flex items-center space-x-1.5 text-white">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-sm font-medium">{vehicle.seats} Seats</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-stone-400">{vehicle.brand} • {vehicle.year}</span>
            <div className="text-right">
              <span className="text-xs text-stone-400">Per day</span>
              <p className="font-bold text-stone-900">
                {formatPrice(vehicle.pricePerDayPKR, vehicle.pricePerDayUSD, vehicle.pricePerDayEUR)}
              </p>
            </div>
          </div>

          <h3 className="font-serif text-xl font-bold text-stone-900 mb-2 group-hover:text-mountain-600 transition-colors">
            {vehicle.name}
          </h3>

          <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">
            {vehicle.description}
          </p>

          {/* Features */}
          {features.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {features.slice(0, 4).map((feature, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs bg-stone-50 text-stone-600 rounded-md"
                >
                  {feature}
                </span>
              ))}
              {features.length > 4 && (
                <span className="px-2 py-1 text-xs bg-stone-50 text-stone-400 rounded-md">
                  +{features.length - 4} more
                </span>
              )}
            </div>
          )}

          {vehicle.availableForRental && !vehicle.packageOnly && (
            <button
              onClick={() => setShowInquiry(true)}
              className="w-full py-3 bg-stone-900 text-white text-sm font-medium rounded-xl hover:bg-stone-800 transition-colors"
            >
              Rent This Vehicle
            </button>
          )}
          {vehicle.packageOnly && (
            <p className="text-center text-sm text-stone-400 py-3">
              Available with tour packages only
            </p>
          )}
        </div>
      </div>

      <InquiryModal
        isOpen={showInquiry}
        onClose={() => setShowInquiry(false)}
        type="rental"
        itemName={`${vehicle.brand} ${vehicle.name}`}
        itemId={vehicle.id}
      />
    </>
  );
}
