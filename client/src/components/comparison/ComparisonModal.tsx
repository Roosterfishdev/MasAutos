import { useComparison } from '@/contexts/ComparisonContext'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { X, Car, Fuel, Gauge, Calendar, MapPin, Palette, Cog, FileText } from 'lucide-react'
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

  return (
    <Dialog open={isFullCompareOpen} onOpenChange={setFullCompareOpen}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold text-gray-900">
              {t('comparison.compareVehicles')}
            </DialogTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={clearCompare}
                className="text-red-600 border-red-200 hover:bg-red-50"
              >
                {t('comparison.clearAll')}
              </Button>
              <DialogClose asChild>
                <Button variant="ghost" size="sm">
                  <X className="h-4 w-4" />
                </Button>
              </DialogClose>
            </div>
          </div>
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
          <div className="space-y-6">
            {/* Vehicle Images and Basic Info */}
            <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${compareVehicles.length}, 1fr)` }}>
              {compareVehicles.map((vehicle) => (
                <Card key={vehicle.id} className="relative">
                  <button
                    onClick={() => removeFromCompare(vehicle.id)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 z-10"
                  >
                    <X className="h-3 w-3" />
                  </button>
                  <CardContent className="p-4">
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
                    <p className="text-2xl font-bold text-[#FF6107] mb-2">
                      ₡{parseFloat(vehicle.price).toLocaleString()}
                    </p>
                    <Badge 
                      variant={vehicle.status === 'available' ? 'default' : 'secondary'}
                      className="mb-2"
                    >
                      {t(`cars.status.${vehicle.status}`)}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Comparison Table */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  {t('comparison.specifications')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {comparisonFields.map((field) => (
                    <div key={field.key} className="border-b border-gray-100 pb-4 last:border-b-0">
                      <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${compareVehicles.length}, 1fr)` }}>
                        <div className="flex items-center gap-2 font-medium text-gray-700">
                          {typeof field.icon === 'string' ? (
                            <span className="text-[#FF6107] font-bold">{field.icon}</span>
                          ) : (
                            <field.icon className="h-4 w-4 text-[#FF6107]" />
                          )}
                          {field.label}
                        </div>
                        {compareVehicles.map((vehicle) => (
                          <div key={vehicle.id} className="text-gray-900 font-medium">
                            {field.format((vehicle as any)[field.key])}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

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