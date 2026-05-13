// Currency conversion utilities
export const CURRENCY_RATES = {
  USD_TO_INR: 83.5, // Current approximate rate (as of 2024)
};

export const formatCurrency = (amount, currency = 'USD') => {
  if (currency === 'INR') {
    const inrAmount = Math.round(amount * CURRENCY_RATES.USD_TO_INR);
    return `₹${inrAmount.toLocaleString('en-IN')}`;
  }
  return `$${amount}`;
};

export const convertToINR = (usdAmount) => {
  return Math.round(usdAmount * CURRENCY_RATES.USD_TO_INR);
};

export const getPriceDisplay = (price, originalPrice = null, showBothCurrencies = true) => {
  if (showBothCurrencies) {
    const usdDisplay = formatCurrency(price, 'USD');
    const inrDisplay = formatCurrency(price, 'INR');

    if (originalPrice) {
      const originalINR = formatCurrency(originalPrice, 'INR');
      return {
        current: `${usdDisplay} (${inrDisplay})`,
        original: `${formatCurrency(originalPrice, 'USD')} (${originalINR})`
      };
    }

    return {
      current: `${usdDisplay} (${inrDisplay})`,
      original: null
    };
  }

  return {
    current: formatCurrency(price, 'INR'),
    original: originalPrice ? formatCurrency(originalPrice, 'INR') : null
  };
};