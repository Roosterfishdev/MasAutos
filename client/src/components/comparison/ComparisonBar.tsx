import { useComparison } from '@/contexts/ComparisonContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { X, Eye, EyeOff, BarChart3 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ComparisonBar() {
  const {
    compareVehicles,
    removeFromCompare,
    clearCompare,
    isCompareVisible,
    setCompareVisible,
    setFullCompareOpen
  } = useComparison();
  const { t } = useTranslation();

  if (compareVehicles.length === 0) {return null;}

  const handleShowComparison = () => {
    setFullCompareOpen(true);
  };

  const placeholders = Array(4 - compareVehicles.length).fill(null);

  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50 transition-transform duration-300 ${
      isCompareVisible ? 'translate-y-0' : 'translate-y-full'
    }`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#FF6107]" />
            <h3 className="font-semibold text-gray-900">
              {t('comparison.title')} ({compareVehicles.length}/4)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCompareVisible(!isCompareVisible)}
              className="text-gray-600 hover:text-gray-900"
            >
              {isCompareVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {isCompareVisible ? t('comparison.hide') : t('comparison.show')}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearCompare}
              className="text-red-600 hover:text-red-700"
            >
              <X className="h-4 w-4" />
              {t('comparison.clear')}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 mb-3">
          {compareVehicles.map((vehicle) => (
            <Card key={vehicle.id} className="relative">
              <CardContent className="p-3">
                <button
                  onClick={() => removeFromCompare(vehicle.id)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 z-10"
                >
                  <X className="h-3 w-3" />
                </button>
                <div className="aspect-video bg-gray-100 rounded-md mb-2 overflow-hidden">
                  {vehicle.images && vehicle.images.length > 0 ? (
                    <img
                      src={vehicle.images[0]}
                      alt={`${vehicle.make} ${vehicle.model}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <BarChart3 className="h-8 w-8" />
                    </div>
                  )}
                </div>
                <h4 className="font-medium text-sm text-gray-900 truncate">
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </h4>
                <p className="text-sm font-semibold text-[#FF6107]">
                  ₡{parseFloat(vehicle.price).toLocaleString()}
                </p>
              </CardContent>
            </Card>
          ))}

          {placeholders.map((_, index) => (
            <Card key={`placeholder-${index}`} className="border-2 border-dashed border-gray-300">
              <CardContent className="p-3">
                <div className="aspect-video bg-gray-50 rounded-md mb-2 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <BarChart3 className="h-8 w-8 mx-auto mb-1" />
                    <p className="text-xs">{t('comparison.addVehicle')}</p>
                  </div>
                </div>
                <div className="h-8"></div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={handleShowComparison}
            disabled={compareVehicles.length < 2}
            className="bg-[#FF6107] hover:bg-[#e5560a] text-white px-6 py-2"
          >
            {t('comparison.compare')} ({compareVehicles.length})
          </Button>
        </div>
      </div>
    </div>
  );
}