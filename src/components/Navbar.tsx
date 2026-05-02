/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/constants";
import { useCurrency } from "@/lib/currency-context";
import { Currency } from "@/lib/constants";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Tour Packages" },
  { href: "/fleet", label: "Our Fleet" },
  { href: "/bakery", label: "Bakery & Store" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const currencyOptions: { value: Currency; label: string; flag: string }[] = [
  { value: "PKR", label: "PKR", flag: "🇵🇰" },
  { value: "USD", label: "USD", flag: "🇺🇸" },
  { value: "EUR", label: "EUR", flag: "🇪🇺" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showCurrency, setShowCurrency] = useState(false);
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) setIsOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const isHome = pathname === "/";
  const navBg = isScrolled || !isHome
    ? "bg-white/95 backdrop-blur-md shadow-sm"
    : "bg-transparent";
  const textColor = isScrolled || !isHome ? "text-stone-800" : "text-white";
  const logoColor = isScrolled || !isHome ? "text-stone-900" : "text-white";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex flex-col">
              <span className={`font-serif text-xl font-bold tracking-tight ${logoColor}`}>
                ALSADAT
              </span>
              <span className={`text-[10px] tracking-[0.3em] uppercase ${textColor} opacity-80`}>
                Travels & Tours
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  pathname === link.href
                    ? isScrolled || !isHome
                      ? "text-mountain-600 bg-mountain-50"
                      : "text-white bg-white/20"
                    : `${textColor} hover:bg-white/10`
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side: Currency + CTA */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Currency Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowCurrency(!showCurrency)}
                className={`flex items-center space-x-1 px-3 py-2 text-sm rounded-md transition-colors ${textColor} hover:bg-white/10`}
              >
                <span>{currencyOptions.find((c) => c.value === currency)?.flag}</span>
                <span className="font-medium">{currency}</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {showCurrency && (
                <div className="absolute right-0 mt-1 w-32 bg-white rounded-lg shadow-lg border border-stone-200 py-1 animate-slide-down">
                  {currencyOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setCurrency(option.value);
                        setShowCurrency(false);
                      }}
                      className={`w-full flex items-center space-x-2 px-3 py-2 text-sm hover:bg-stone-50 ${
                        currency === option.value ? "text-mountain-600 font-medium" : "text-stone-700"
                      }`}
                    >
                      <span>{option.flag}</span>
                      <span>{option.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CTA Button */}
            <Link
              href="/contact"
              className="px-5 py-2.5 bg-stone-900 text-white text-sm font-medium rounded-lg hover:bg-stone-800 transition-colors"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-md ${textColor}`}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden bg-white rounded-b-2xl shadow-lg border-t border-stone-100 animate-slide-down">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    pathname === link.href
                      ? "text-mountain-600 bg-mountain-50"
                      : "text-stone-700 hover:bg-stone-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-stone-100 mt-3">
                <div className="flex items-center space-x-2 px-4 py-2">
                  <span className="text-sm text-stone-500">Currency:</span>
                  {currencyOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setCurrency(option.value)}
                      className={`px-3 py-1.5 text-sm rounded-md ${
                        currency === option.value
                          ? "bg-mountain-100 text-mountain-700 font-medium"
                          : "text-stone-600 hover:bg-stone-50"
                      }`}
                    >
                      {option.flag} {option.label}
                    </button>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="block mx-4 mt-2 px-5 py-3 bg-stone-900 text-white text-sm font-medium rounded-lg text-center hover:bg-stone-800"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
