import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatInputValue, validateCurrencyInput, convertPrice } from '@/lib/currency';

interface CurrencyInputProps {
  value: number;
  currency: 'USD' | 'CRC';
  onValueChange: (value: number) => void;
  onCurrencyChange: (currency: 'USD' | 'CRC') => void;
  label?: string;
  placeholder?: string;
  error?: string;
  className?: string;
}

export function CurrencyInput({
  value,
  currency,
  onValueChange,
  onCurrencyChange,
  label = "Price",
  placeholder = "Enter price",
  error,
  className = ""
}: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState('');
  const [conversionPreview, setConversionPreview] = useState<string>('');

  // Update display value when external value changes
  useEffect(() => {
    if (value > 0) {
      setDisplayValue(formatInputValue(value.toString(), currency));
    } else {
      setDisplayValue('');
    }
  }, [value, currency]);

  // Update conversion preview
  useEffect(() => {
    async function updatePreview() {
      if (value > 0) {
        try {
          const convertedAmount = await convertPrice(
            value, 
            currency, 
            currency === 'USD' ? 'CRC' : 'USD'
          );
          
          const targetCurrency = currency === 'USD' ? 'CRC' : 'USD';
          const formattedAmount = formatInputValue(convertedAmount.toString(), targetCurrency);
          const symbol = targetCurrency === 'USD' ? '$' : '₡';
          
          setConversionPreview(`≈ ${symbol}${formattedAmount}`);
        } catch (error) {
          setConversionPreview('');
        }
      } else {
        setConversionPreview('');
      }
    }

    updatePreview();
  }, [value, currency]);

  const handleInputChange = (inputValue: string) => {
    setDisplayValue(inputValue);
    
    // Extract numeric value
    const numericValue = parseFloat(inputValue.replace(/[^\d.]/g, ''));
    
    if (!isNaN(numericValue) && validateCurrencyInput(inputValue, currency)) {
      onValueChange(numericValue);
    } else if (inputValue === '') {
      onValueChange(0);
    }
  };

  const handleCurrencyChange = async (newCurrency: 'USD' | 'CRC') => {
    if (newCurrency === currency) return;
    
    try {
      // Convert current value to new currency
      if (value > 0) {
        const convertedValue = await convertPrice(value, currency, newCurrency);
        onValueChange(convertedValue);
      }
      onCurrencyChange(newCurrency);
    } catch (error) {
      console.error('Error converting currency:', error);
      onCurrencyChange(newCurrency);
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && <Label>{label}</Label>}
      
      <div className="flex space-x-2">
        <div className="flex-1">
          <div className="relative">
            <span className="absolute left-3 top-3 text-gray-500 text-sm">
              {currency === 'USD' ? '$' : '₡'}
            </span>
            <Input
              type="text"
              value={displayValue}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder={placeholder}
              className={`pl-8 ${error ? 'border-red-500' : ''}`}
            />
          </div>
          
          {conversionPreview && (
            <div className="text-xs text-gray-500 mt-1 pl-2">
              {conversionPreview}
            </div>
          )}
          
          {error && (
            <div className="text-xs text-red-500 mt-1">
              {error}
            </div>
          )}
        </div>
        
        <Select value={currency} onValueChange={handleCurrencyChange}>
          <SelectTrigger className="w-20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="CRC">₡ CRC</SelectItem>
            <SelectItem value="USD">$ USD</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}