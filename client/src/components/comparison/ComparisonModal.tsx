import { useComparison } from '@/contexts/ComparisonContext'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { X, Car, Fuel, Gauge, Calendar, MapPin, Palette, Cog, FileText, Check, Settings } from 'lucide-react'
import { useTranslation } from 'react-i18next'
// Helper function to format mileage
const formatMileage = (mileage: number) => {
  return `${mileage.toLocaleString()} km`
}

export default function ComparisonModal() {
  const { 
    compareVehicles, 
    isFullCompareOpen, 
    setFullCompareOpen,
    removeFromCompare,
    clearCompare 
  } = useComparison()
  const { t } = useTranslation()

  const comparisonFields = [
    { key: 'price', label: t('cars.price'), icon: '₡', format: (value: string) => `₡${parseFloat(value).toLocaleString()}` },
    { key: 'year', label: t('cars.year'), icon: Calendar, format: (value: number) => value.toString() },
    { key: 'mileage', label: t('cars.mileage'), icon: Gauge, format: (value: number) => formatMileage(value) },
    { key: 'fuelType', label: t('cars.fuelType'), icon: Fuel, format: (value: string) => t(`fuel.${value}`) },
    { key: 'transmission', label: t('cars.transmission'), icon: Cog, format: (value: string | null) => value ? t(`transmission.${value}`) : t('common.notSpecified') },
    { key: 'engineSize', label: t('cars.engineSize'), icon: Car, format: (value: string | null) => value || t('common.notSpecified') },
    { key: 'exteriorColor', label: t('cars.exteriorColor'), icon: Palette, format: (value: string | null) => value || t('common.notSpecified') },
    { key: 'condition', label: t('cars.condition'), icon: MapPin, format: (value: string) => t(`condition.${value}`) },
  ]

  // Get all unique features from all vehicles for consistent comparison
  const allFeatures = Array.from(
    new Set(
      compareVehicles.flatMap(vehicle => vehicle.features || [])
    )
  ).sort()

  return (
    <Dialog open={isFullCompareOpen} onOpenChange={setFullCompareOpen}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">
            {t('comparison.compareVehicles')}
          </DialogTitle>
        </DialogHeader>

        {compareVehicles.length === 0 ? (
          <div className="text-center py-12">
            <Car className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {t('comparison.noVehicles')}
            </h3>
            <p className="text-gray-500">
              {t('comparison.addVehiclesToCompare')}
            </p>
          </div>
        ) : (
          <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${compareVehicles.length}, 1fr)` }}>
            {compareVehicles.map((vehicle) => (
              <Card key={vehicle.id} className="relative">
                <button
                  onClick={() => removeFromCompare(vehicle.id)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 z-10"
                >
                  <X className="h-3 w-3" />
                </button>
                <CardContent className="p-4">
                  {/* Vehicle Image and Basic Info */}
                  <div className="aspect-video bg-gray-100 rounded-lg mb-4 overflow-hidden">
                    {vehicle.images && vehicle.images.length > 0 ? (
                      <img 
                        src={vehicle.images[0]} 
                        alt={`${vehicle.make} ${vehicle.model}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <Car className="h-12 w-12" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1">
                    {vehicle.year} {vehicle.make} {vehicle.model}
                  </h3>
                  <p className="text-2xl font-bold text-[#FF6107] mb-4">
                    ₡{parseFloat(vehicle.price).toLocaleString()}
                  </p>

                  {/* Specifications within the same card */}
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <FileText className="h-4 w-4 text-[#FF6107]" />
                      {t('comparison.specifications')}
                    </h4>
                    <div className="space-y-3">
                      {comparisonFields.map((field) => (
                        <div key={field.key} className="flex justify-between items-center py-1">
                          <span className="flex items-center gap-2 text-sm text-gray-600">
                            {typeof field.icon === 'string' ? (
                              <span className="text-[#FF6107] font-bold text-xs">{field.icon}</span>
                            ) : (
                              <field.icon className="h-3 w-3 text-[#FF6107]" />
                            )}
                            {field.label}
                          </span>
                          <span className="text-sm font-medium text-gray-900">
                            {field.format((vehicle as any)[field.key])}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Features within the same card */}
                  {allFeatures.length > 0 && (
                    <div className="border-t pt-4 mt-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Settings className="h-4 w-4 text-[#FF6107]" />
                        {t('comparison.features')}
                      </h4>
                      <div className="space-y-2">
                        {allFeatures.map((feature) => {
                          const hasFeature = vehicle.features?.includes(feature) || false
                          return (
                            <div key={feature} className="flex items-center gap-2 py-1">
                              <Check 
                                className={`h-3 w-3 ${
                                  hasFeature ? 'text-[#FF6107]' : 'text-gray-300'
                                }`} 
                              />
                              <span className={`text-sm ${
                                hasFeature ? 'font-medium text-gray-900' : 'text-gray-400'
                              }`}>
                                {t(`features.${feature}`, feature)}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}

            {/* Features Comparison */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cog className="h-5 w-5" />
                  {t('comparison.features')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${compareVehicles.length}, 1fr)` }}>
                  {compareVehicles.map((vehicle) => (
                    <div key={vehicle.id}>
                      <h4 className="font-medium text-gray-900 mb-3">
                        {vehicle.make} {vehicle.model}
                      </h4>
                      <div className="space-y-2">
                        {vehicle.features && vehicle.features.length > 0 ? (
                          vehicle.features.map((feature, index) => (
                            <Badge key={index} variant="outline" className="mr-2 mb-2">
                              {feature}
                            </Badge>
                          ))
                        ) : (
                          <p className="text-gray-500 text-sm">{t('comparison.noFeatures')}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}