"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { Currency, currencyConfig } from "./constants";

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPrice: (pkr: number, usd: number, eur: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

function getInitialCurrency(): Currency {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("currency") as Currency;
    if (saved && currencyConfig[saved]) return saved;
  }
  return "PKR";
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(getInitialCurrency);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    if (typeof window !== "undefined") {
      localStorage.setItem("currency", c);
    }
  }, []);

  const formatPrice = useCallback(
    (pkr: number, usd: number, eur: number): string => {
      const config = currencyConfig[currency];
      let value: number;
      switch (currency) {
        case "USD":
          value = usd;
          break;
        case "EUR":
          value = eur;
          break;
        default:
          value = pkr;
      }
      return `${config.symbol} ${value.toLocaleString(config.locale)}`;
    },
    [currency]
  );

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency must be used within CurrencyProvider");
  return context;
}
