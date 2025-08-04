import { createContext, useContext, useState, ReactNode } from 'react';
import { type Car } from '@shared/schema';

interface ComparisonContextType {
  compareVehicles: Car[]
  addToCompare: (vehicle: Car) => void
  removeFromCompare: (vehicleId: string) => void
  clearCompare: () => void
  isInCompare: (vehicleId: string) => boolean
  isCompareVisible: boolean
  setCompareVisible: (visible: boolean) => void
  isFullCompareOpen: boolean
  setFullCompareOpen: (open: boolean) => void
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export function useComparison() {
  const context = useContext(ComparisonContext);
  if (context === undefined) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
}

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [compareVehicles, setCompareVehicles] = useState<Car[]>([]);
  const [isCompareVisible, setCompareVisible] = useState(false);
  const [isFullCompareOpen, setFullCompareOpen] = useState(false);

  const addToCompare = (vehicle: Car) => {
    setCompareVehicles(prev => {
      // Don't add if already in compare or if we have 4 vehicles
      if (prev.find(v => v.id === vehicle.id) || prev.length >= 4) {
        return prev;
      }
      const newVehicles = [...prev, vehicle];
      setCompareVisible(true);
      return newVehicles;
    });
  };

  const removeFromCompare = (vehicleId: string) => {
    setCompareVehicles(prev => {
      const newVehicles = prev.filter(v => v.id !== vehicleId);
      if (newVehicles.length === 0) {
        setCompareVisible(false);
      }
      return newVehicles;
    });
  };

  const clearCompare = () => {
    setCompareVehicles([]);
    setCompareVisible(false);
    setFullCompareOpen(false);
  };

  const isInCompare = (vehicleId: string) => {
    return compareVehicles.some(v => v.id === vehicleId);
  };

  return (
    <ComparisonContext.Provider value={{
      compareVehicles,
      addToCompare,
      removeFromCompare,
      clearCompare,
      isInCompare,
      isCompareVisible,
      setCompareVisible,
      isFullCompareOpen,
      setFullCompareOpen
    }}>
      {children}
    </ComparisonContext.Provider>
  );
}