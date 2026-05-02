export const siteConfig = {
  name: "Alsadat Travels & Tours",
  tagline: "Premium Luxury Tours & Transport in Skardu",
  description: "Experience the majestic beauty of Skardu with Alsadat Travels & Tours. Premium luxury tours, world-class transport fleet, and artisanal bakery in the heart of Gilgit-Baltistan.",
  url: process.env.SITE_URL || "https://alsadattravels.com",
  email: "info@alsadattravels.com",
  phone: "+92 300 1234567",
  whatsapp: process.env.WHATSAPP_NUMBER || "+923001234567",
  address: "Main Bazaar, Skardu, Gilgit-Baltistan, Pakistan",
  instagram: process.env.INSTAGRAM_USERNAME || "alsadattravels",
  facebook: "alsadattravels",
  youtube: "@alsadattravels",
  businessHours: {
    bakery: "7:00 AM - 10:00 PM (Daily)",
    office: "9:00 AM - 6:00 PM (Mon-Sat)",
  },
  coordinates: {
    lat: 35.2974,
    lng: 75.6354,
  },
};

export const currencyConfig = {
  PKR: { symbol: "Rs", code: "PKR", locale: "en-PK" },
  USD: { symbol: "$", code: "USD", locale: "en-US" },
  EUR: { symbol: "€", code: "EUR", locale: "de-DE" },
};

export type Currency = keyof typeof currencyConfig;

export const tourDifficulties = ["Easy", "Moderate", "Challenging", "Extreme"] as const;
export const luxuryLevels = ["Standard", "Premium", "Luxury", "Ultra-Luxury"] as const;
export const vehicleTypes = ["SUV", "Sedan", "Van", "Minibus", "4x4"] as const;
export const bakeryCategories = ["Pastry", "Cake", "Bread", "Snack", "Beverage", "General"] as const;
export const galleryCategories = ["Landscape", "Culture", "Adventure", "Food", "Transport"] as const;
export const bookingStatuses = ["pending", "contacted", "confirmed", "cancelled"] as const;
