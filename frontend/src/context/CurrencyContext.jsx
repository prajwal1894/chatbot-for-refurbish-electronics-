import { createContext, useContext, useState, useEffect } from 'react';

const CurrencyContext = createContext();

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};

export const CurrencyProvider = ({ children }) => {
  const [currencyMode, setCurrencyMode] = useState('both'); // 'usd', 'inr', 'both'

  // Load preference from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('currencyMode');
    if (saved) {
      setCurrencyMode(saved);
    }
  }, []);

  // Save preference to localStorage
  const updateCurrencyMode = (mode) => {
    setCurrencyMode(mode);
    localStorage.setItem('currencyMode', mode);
  };

  const getPriceDisplay = (price, originalPrice = null) => {
    const { formatCurrency } = require('../utils/currency');

    if (currencyMode === 'usd') {
      return {
        current: formatCurrency(price, 'USD'),
        original: originalPrice ? formatCurrency(originalPrice, 'USD') : null
      };
    } else if (currencyMode === 'inr') {
      return {
        current: formatCurrency(price, 'INR'),
        original: originalPrice ? formatCurrency(originalPrice, 'INR') : null
      };
    } else {
      // both
      return {
        current: `${formatCurrency(price, 'USD')} (${formatCurrency(price, 'INR')})`,
        original: originalPrice ? `${formatCurrency(originalPrice, 'USD')} (${formatCurrency(originalPrice, 'INR')})` : null
      };
    }
  };

  const value = {
    currencyMode,
    setCurrencyMode: updateCurrencyMode,
    getPriceDisplay
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};