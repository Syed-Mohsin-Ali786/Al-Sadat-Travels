"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(7, "Phone number is required"),
  country: z.string().min(2, "Country is required"),
  travelDate: z.string().optional(),
  groupSize: z.string().optional(),
  message: z.string().optional(),
});

type InquiryFormData = z.infer<typeof inquirySchema>;

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "tour" | "rental";
  itemName: string;
  itemId?: string;
}

export default function InquiryModal({ isOpen, onClose, type, itemName, itemId }: InquiryModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
  });

  const onSubmit = async (data: InquiryFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          type,
          tourId: type === "tour" ? itemId : undefined,
          vehicleId: type === "rental" ? itemId : undefined,
        }),
      });
      if (response.ok) {
        setIsSuccess(true);
        reset();
        setTimeout(() => {
          setIsSuccess(false);
          onClose();
        }, 3000);
      }
    } catch (error) {
      console.error("Error submitting inquiry:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fade-in-up">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-stone-100 px-6 py-4 rounded-t-2xl flex items-center justify-between">
          <div>
            <h3 className="font-serif text-xl font-bold text-stone-900">
              {type === "tour" ? "Tour Inquiry" : "Rental Inquiry"}
            </h3>
            <p className="text-sm text-stone-500 mt-0.5">{itemName}</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center hover:bg-stone-200 transition-colors"
          >
            <svg className="w-5 h-5 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Success Message */}
        {isSuccess && (
          <div className="mx-6 mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
            <div className="flex items-center space-x-3">
              <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <p className="font-medium text-green-800">Inquiry Submitted!</p>
                <p className="text-sm text-green-600">We'll get back to you within 24 hours.</p>
              </div>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Full Name *</label>
              <input
                {...register("name")}
                className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-mountain-400 focus:ring-2 focus:ring-mountain-100 outline-none transition-all text-sm"
                placeholder="Your full name"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Email *</label>
              <input
                {...register("email")}
                type="email"
                className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-mountain-400 focus:ring-2 focus:ring-mountain-100 outline-none transition-all text-sm"
                placeholder="your@email.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Phone *</label>
              <input
                {...register("phone")}
                type="tel"
                className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-mountain-400 focus:ring-2 focus:ring-mountain-100 outline-none transition-all text-sm"
                placeholder="+92 300 1234567"
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Country *</label>
              <input
                {...register("country")}
                className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-mountain-400 focus:ring-2 focus:ring-mountain-100 outline-none transition-all text-sm"
                placeholder="Your country"
              />
              {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Preferred Date</label>
              <input
                {...register("travelDate")}
                type="date"
                className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-mountain-400 focus:ring-2 focus:ring-mountain-100 outline-none transition-all text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Group Size</label>
              <select
                {...register("groupSize")}
                className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-mountain-400 focus:ring-2 focus:ring-mountain-100 outline-none transition-all text-sm"
              >
                <option value="">Select</option>
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3-5">3-5 People</option>
                <option value="6-10">6-10 People</option>
                <option value="10+">10+ People</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Message</label>
            <textarea
              {...register("message")}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-mountain-400 focus:ring-2 focus:ring-mountain-100 outline-none transition-all text-sm resize-none"
              placeholder="Any special requirements or questions..."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-stone-900 text-white font-medium rounded-lg hover:bg-stone-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center space-x-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>Submitting...</span>
              </span>
            ) : (
              "Submit Inquiry"
            )}
          </button>

          <p className="text-xs text-stone-400 text-center">
            Our team will review your inquiry and contact you within 24 hours to finalize details and arrange payment.
          </p>
        </form>
      </div>
    </div>
  );
}
