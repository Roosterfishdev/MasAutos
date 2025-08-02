import { useState, useEffect } from 'react';
import { formatPriceWithConversion } from '@/lib/currency';

interface PriceDisplayProps {
  price: number;
  currency: 'USD' | 'CRC';
  showBothCurrencies?: boolean;
  primaryClassName?: string;
  secondaryClassName?: string;
}

export function PriceDisplay({ 
  price, 
  currency, 
  showBothCurrencies = true,
  primaryClassName = "text-lg font-bold text-gray-900",
  secondaryClassName = "text-sm text-gray-600"
}: PriceDisplayProps) {
  const [displayData, setDisplayData] = useState<{
    primary: string;
    secondary: string | null;
  }>({ primary: '', secondary: null });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    
    async function loadPriceData() {
      if (!isMounted) return;
      
      setIsLoading(true);
      try {
        const result = await formatPriceWithConversion({ 
          price, 
          currency, 
          showBothCurrencies 
        });
        
        if (isMounted) {
          setDisplayData(result);
        }
      } catch (error) {
        console.error('Error formatting price:', error);
        // Fallback display
        if (isMounted) {
          setDisplayData({
            primary: currency === 'USD' ? `$${price}` : `₡${price}`,
            secondary: null
          });
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    const timeoutId = setTimeout(loadPriceData, 50); // Debounce to prevent excessive calls
    
    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [price, currency, showBothCurrencies]);

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-5 bg-gray-200 rounded w-20 mb-1"></div>
        {showBothCurrencies && (
          <div className="h-4 bg-gray-200 rounded w-16"></div>
        )}
      </div>
    );
  }

  return (
    <div className="price-display">
      <div className={primaryClassName}>
        {displayData.primary}
      </div>
      {displayData.secondary && (
        <div className={secondaryClassName}>
          {displayData.secondary}
        </div>
      )}
    </div>
  );
}