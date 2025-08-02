interface ExchangeRateResponse {
  data: {
    [key: string]: number;
  };
}

interface CurrencyFormatOptions {
  currency: 'USD' | 'CRC';
  amount: number;
}

interface PriceDisplayProps {
  price: number;
  currency: 'USD' | 'CRC';
  showBothCurrencies?: boolean;
}

// Cache for exchange rates to avoid too many API calls
let cachedRate: { rate: number; timestamp: number } | null = null;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

export async function getUSDToCRCRate(): Promise<number> {
  // Return cached rate if still valid
  if (cachedRate && Date.now() - cachedRate.timestamp < CACHE_DURATION) {
    return cachedRate.rate;
  }

  try {
    const response = await fetch('/api/currency/convert?amount=1&from=USD&to=CRC');
    
    if (!response.ok) {
      throw new Error('Failed to fetch exchange rate');
    }
    
    const data = await response.json();
    const rate = data.rate;
    
    if (!rate) {
      throw new Error('Rate not found in response');
    }
    
    // Cache the rate
    cachedRate = { rate, timestamp: Date.now() };
    return rate;
  } catch (error) {
    console.error('Error fetching exchange rate:', error);
    // Fallback rate if API fails (approximate rate as of 2024)
    return 520;
  }
}

export function formatCurrency({ currency, amount }: CurrencyFormatOptions): string {
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: amount >= 1000 ? 0 : 2,
    }).format(amount);
  } else {
    return new Intl.NumberFormat('es-CR', {
      style: 'currency',
      currency: 'CRC',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }
}

export async function convertPrice(amount: number, fromCurrency: 'USD' | 'CRC', toCurrency: 'USD' | 'CRC'): Promise<number> {
  if (fromCurrency === toCurrency) {
    return amount;
  }
  
  try {
    const response = await fetch(`/api/currency/convert?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`);
    
    if (!response.ok) {
      throw new Error('Failed to convert currency');
    }
    
    const data = await response.json();
    return data.convertedAmount;
  } catch (error) {
    console.error('Error converting currency:', error);
    // Fallback using cached rate
    const rate = await getUSDToCRCRate();
    
    if (fromCurrency === 'USD' && toCurrency === 'CRC') {
      return amount * rate;
    } else {
      return amount / rate;
    }
  }
}

export async function formatPriceWithConversion({ price, currency, showBothCurrencies = true }: PriceDisplayProps) {
  const primaryPrice = formatCurrency({ currency, amount: price });
  
  if (!showBothCurrencies) {
    return { primary: primaryPrice, secondary: null };
  }
  
  try {
    const convertedAmount = await convertPrice(price, currency, currency === 'USD' ? 'CRC' : 'USD');
    const secondaryPrice = formatCurrency({ 
      currency: currency === 'USD' ? 'CRC' : 'USD', 
      amount: convertedAmount 
    });
    
    // Always show CRC as primary, USD as secondary
    if (currency === 'USD') {
      return { 
        primary: secondaryPrice, // CRC
        secondary: primaryPrice // USD
      };
    } else {
      return { 
        primary: primaryPrice, // CRC
        secondary: formatCurrency({ currency: 'USD', amount: convertedAmount }) // USD
      };
    }
  } catch (error) {
    console.error('Error converting price:', error);
    return { primary: primaryPrice, secondary: null };
  }
}

export function validateCurrencyInput(value: string, currency: 'USD' | 'CRC'): boolean {
  const numericValue = parseFloat(value.replace(/[^\d.]/g, ''));
  
  if (isNaN(numericValue) || numericValue < 0) {
    return false;
  }
  
  // Basic range validation
  if (currency === 'USD' && (numericValue < 100 || numericValue > 1000000)) {
    return false;
  }
  
  if (currency === 'CRC' && (numericValue < 50000 || numericValue > 500000000)) {
    return false;
  }
  
  return true;
}

export function formatInputValue(value: string, currency: 'USD' | 'CRC'): string {
  // Remove non-numeric characters except decimal point
  const cleanValue = value.replace(/[^\d.]/g, '');
  
  // Handle multiple decimal points
  const parts = cleanValue.split('.');
  if (parts.length > 2) {
    return parts[0] + '.' + parts.slice(1).join('');
  }
  
  const numericValue = parseFloat(cleanValue);
  if (isNaN(numericValue)) {
    return '';
  }
  
  // Format with appropriate locale
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(numericValue);
  } else {
    return new Intl.NumberFormat('es-CR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(numericValue);
  }
}