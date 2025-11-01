// src/context/LanguageContext.js
import React, { createContext, useState, useContext } from "react";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en"); // default English

  // Toggle between English and Marathi
  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "mr" : "en"));
  };

  // 🔤 Translate English ↔ Marathi text
  const t = (en, mr) => (language === "en" ? en : mr);

  const toMarathiNumber = (num) => {
    if (num === null || num === undefined) return "";
    const marathiDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
    return num.toString().replace(/\d/g, (digit) => marathiDigits[digit]);
  };

  const formatNumber = (num) => {
    if (language === "mr") return toMarathiNumber(num);
    return num;
  };

  return (
    <LanguageContext.Provider
      value={{ language, toggleLanguage, t, formatNumber }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook for easy access
export const useLanguage = () => useContext(LanguageContext);
