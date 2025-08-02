import { useState, useEffect, useMemo } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { type Car } from "@shared/schema";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Filter, X, Search, SlidersHorizontal, Car as CarIcon } from "lucide-react";
import { popularMakesInCostaRica } from "@/lib/car-makes";
import { CarLogo } from "@/components/CarLogo";
import { useDebounce } from "@/hooks/use-debounce";

// Filter types
interface Filters {
  make?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  minMileage?: number;
  maxMileage?: number;
  minYear?: number;
  maxYear?: number;
  bodyStyle?: string;
  fuelType?: string;
  transmission?: string;
  features?: string[];
  condition?: string;
}

// Temporary filters that get applied when user clicks "Aplicar Filtros"
interface TempFilters extends Filters {
  priceCurrency?: 'USD' | 'CRC';
}

// Car features available for filtering
const AVAILABLE_FEATURES = [
  "AC", "Sunroof", "Leather Seats", "Navigation", "Bluetooth", "USB Port", 
  "Power Windows", "Power Steering", "ABS", "Airbags", "Backup Camera",
  "Cruise Control", "Heated Seats", "Keyless Entry", "Remote Start",
  "Premium Sound", "Alloy Wheels", "Fog Lights", "Tinted Windows"
];

// Body styles and fuel types
const BODY_STYLES = ["sedan", "suv", "hatchback", "coupe", "convertible", "pickup4x4", "pickup4x2", "van", "crossover", "smallsuv"];
const FUEL_TYPES = ["gasoline", "diesel", "hybrid", "electric"];
const TRANSMISSIONS = ["manual", "automatic", "cvt"];
const CONDITIONS = ["new", "used", "certified"];

export default function BuyPage() {
  const { t } = useTranslation();
  const [, navigate] = useLocation();
  const [filters, setFilters] = useState<Filters>({});
  const [tempFilters, setTempFilters] = useState<TempFilters>({ priceCurrency: 'CRC' });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  // Read URL parameters on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const initialFilters: Filters = {};
    
    if (urlParams.get('make')) initialFilters.make = urlParams.get('make')!;
    if (urlParams.get('model')) initialFilters.model = urlParams.get('model')!;
    if (urlParams.get('bodyStyle')) initialFilters.bodyStyle = urlParams.get('bodyStyle')!;
    if (urlParams.get('fuelType')) initialFilters.fuelType = urlParams.get('fuelType')!;
    if (urlParams.get('transmission')) initialFilters.transmission = urlParams.get('transmission')!;
    if (urlParams.get('condition')) initialFilters.condition = urlParams.get('condition')!;
    if (urlParams.get('minPrice')) initialFilters.minPrice = Number(urlParams.get('minPrice'));
    if (urlParams.get('maxPrice')) initialFilters.maxPrice = Number(urlParams.get('maxPrice'));
    if (urlParams.get('minMileage')) initialFilters.minMileage = Number(urlParams.get('minMileage'));
    if (urlParams.get('maxMileage')) initialFilters.maxMileage = Number(urlParams.get('maxMileage'));
    if (urlParams.get('minYear')) initialFilters.minYear = Number(urlParams.get('minYear'));
    if (urlParams.get('maxYear')) initialFilters.maxYear = Number(urlParams.get('maxYear'));
    if (urlParams.get('features')) initialFilters.features = urlParams.get('features')!.split(',');
    if (urlParams.get('search')) setSearchTerm(urlParams.get('search')!);
    if (urlParams.get('page')) setPage(Number(urlParams.get('page')));
    
    setFilters(initialFilters);
  }, []);
  
  // Debounce search term and filters to avoid excessive API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const debouncedFilters = useDebounce(filters, 300);

  // Build query parameters from filters
  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    
    if (debouncedSearchTerm) params.set('search', debouncedSearchTerm);
    if (debouncedFilters.make) params.set('make', debouncedFilters.make);
    if (debouncedFilters.model) params.set('model', debouncedFilters.model);
    if (debouncedFilters.minPrice) params.set('minPrice', debouncedFilters.minPrice.toString());
    if (debouncedFilters.maxPrice) params.set('maxPrice', debouncedFilters.maxPrice.toString());
    if (debouncedFilters.minMileage) params.set('minMileage', debouncedFilters.minMileage.toString());
    if (debouncedFilters.maxMileage) params.set('maxMileage', debouncedFilters.maxMileage.toString());
    if (debouncedFilters.minYear) params.set('minYear', debouncedFilters.minYear.toString());
    if (debouncedFilters.maxYear) params.set('maxYear', debouncedFilters.maxYear.toString());
    if (debouncedFilters.bodyStyle) params.set('bodyStyle', debouncedFilters.bodyStyle);
    if (debouncedFilters.fuelType) params.set('fuelType', debouncedFilters.fuelType);
    if (debouncedFilters.transmission) params.set('transmission', debouncedFilters.transmission);
    if (debouncedFilters.condition) params.set('condition', debouncedFilters.condition);
    if (debouncedFilters.features?.length) params.set('features', debouncedFilters.features.join(','));
    
    params.set('page', page.toString());
    return params.toString();
  }, [debouncedSearchTerm, debouncedFilters, page]);

  // Fetch cars with filters
  const { data: carsData, isLoading, error } = useQuery({
    queryKey: ['/api/cars', queryParams],
    queryFn: async () => {
      const response = await fetch(`/api/cars?${queryParams}`);
      if (!response.ok) throw new Error('Failed to fetch cars');
      return response.json();
    },
  });

  // Get models for selected make (for temp filters)
  const modelsForMake = useMemo(() => {
    if (!tempFilters.make) return [];
    const makeData = popularMakesInCostaRica.find(m => 
      typeof m === 'object' && 'value' in m && m.value === tempFilters.make
    ) as { value: string; label: string; models: string[] } | undefined;
    return makeData?.models || [];
  }, [tempFilters.make]);

  // Update temporary filters (not applied until user clicks "Aplicar Filtros")
  const updateTempFilter = (key: keyof TempFilters, value: any) => {
    setTempFilters(prev => {
      const newFilters = { ...prev, [key]: value };
      // Reset model when make changes
      if (key === 'make') {
        delete newFilters.model;
      }
      return newFilters;
    });
  };

  // Apply filters from temp to actual filters
  const applyFilters = () => {
    const { priceCurrency, ...filtersToApply } = tempFilters;
    setFilters(filtersToApply);
    setPage(1);
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({});
    setTempFilters({ priceCurrency: 'CRC' });
    setSearchTerm("");
    setPage(1);
  };

  // Format number with commas
  const formatNumber = (value: string) => {
    const num = value.replace(/,/g, '');
    if (num === '') return '';
    return Number(num).toLocaleString();
  };

  // Parse formatted number back to number
  const parseFormattedNumber = (value: string) => {
    return Number(value.replace(/,/g, ''));
  };

  // Toggle feature filter in temp filters
  const toggleFeature = (feature: string) => {
    setTempFilters(prev => {
      const currentFeatures = prev.features || [];
      const newFeatures = currentFeatures.includes(feature)
        ? currentFeatures.filter(f => f !== feature)
        : [...currentFeatures, feature];
      return { ...prev, features: newFeatures };
    });
  };

  // Filter component
  const FiltersComponent = ({ isMobile = false }) => (
    <div className={`space-y-6 ${isMobile ? 'p-4' : 'sticky top-4'}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">{t('buy.filters')}</h3>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={clearFilters}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          <X className="h-4 w-4 mr-1" />
          {t('buy.clearFilters')}
        </Button>
      </div>

      {/* 1. Make */}
      <div className="space-y-3">
        <Label>{t('buy.make')}</Label>
        <Select value={tempFilters.make || 'all'} onValueChange={(value) => updateTempFilter('make', value === 'all' ? undefined : value)}>
          <SelectTrigger>
            <SelectValue placeholder={t('buy.selectMake')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('buy.allMakes')}</SelectItem>
            {popularMakesInCostaRica.map((make) => {
              const makeObj = typeof make === 'object' ? make : { value: make, label: make };
              return (
                <SelectItem key={makeObj.value} value={makeObj.value}>
                  <div className="flex items-center space-x-3">
                    <CarLogo make={makeObj.label} size={20} />
                    <span>{makeObj.label}</span>
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      {/* 2. Model - Show conditionally */}
      {tempFilters.make && (
        <div className="space-y-3">
          <Label>{t('buy.model')}</Label>
          <Select value={tempFilters.model || 'all'} onValueChange={(value) => updateTempFilter('model', value === 'all' ? undefined : value)}>
            <SelectTrigger>
              <SelectValue placeholder={t('buy.selectModel')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('buy.allModels')}</SelectItem>
              {modelsForMake.map((model: string) => (
                <SelectItem key={model} value={model}>
                  {model}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* 3. Price Range with Currency Toggle */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>{t('buy.priceRange')}</Label>
          <Select 
            value={tempFilters.priceCurrency || 'CRC'} 
            onValueChange={(value: 'USD' | 'CRC') => updateTempFilter('priceCurrency', value)}
          >
            <SelectTrigger className="w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="CRC">₡ CRC</SelectItem>
              <SelectItem value="USD">$ USD</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Input
            placeholder={t('buy.minPrice')}
            value={tempFilters.minPrice ? formatNumber(tempFilters.minPrice.toString()) : ''}
            onChange={(e) => {
              const value = e.target.value.replace(/,/g, '');
              updateTempFilter('minPrice', value ? parseFormattedNumber(value) : undefined);
            }}
          />
          <Input
            placeholder={t('buy.maxPrice')}
            value={tempFilters.maxPrice ? formatNumber(tempFilters.maxPrice.toString()) : ''}
            onChange={(e) => {
              const value = e.target.value.replace(/,/g, '');
              updateTempFilter('maxPrice', value ? parseFormattedNumber(value) : undefined);
            }}
          />
        </div>
      </div>

      {/* 4. Mileage Range */}
      <div className="space-y-3">
        <Label>{t('buy.mileageRange')}</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            placeholder={t('buy.minMileage')}
            value={tempFilters.minMileage ? formatNumber(tempFilters.minMileage.toString()) : ''}
            onChange={(e) => {
              const value = e.target.value.replace(/,/g, '');
              updateTempFilter('minMileage', value ? parseFormattedNumber(value) : undefined);
            }}
          />
          <Input
            placeholder={t('buy.maxMileage')}
            value={tempFilters.maxMileage ? formatNumber(tempFilters.maxMileage.toString()) : ''}
            onChange={(e) => {
              const value = e.target.value.replace(/,/g, '');
              updateTempFilter('maxMileage', value ? parseFormattedNumber(value) : undefined);
            }}
          />
        </div>
      </div>

      {/* 5. Condition */}
      <div className="space-y-3">
        <Label>{t('buy.condition')}</Label>
        <Select value={tempFilters.condition || 'all'} onValueChange={(value) => updateTempFilter('condition', value === 'all' ? undefined : value)}>
          <SelectTrigger>
            <SelectValue placeholder={t('buy.selectCondition')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('buy.allConditions')}</SelectItem>
            {CONDITIONS.map((condition) => (
              <SelectItem key={condition} value={condition}>
                {t(`condition.${condition}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* 6. Accordions for Body & Motor and Features */}
      <Accordion type="single" collapsible className="w-full">
        {/* Body & Motor */}
        <AccordionItem value="body-motor">
          <AccordionTrigger className="text-sm">{t('buy.bodyMotor')}</AccordionTrigger>
          <AccordionContent className="space-y-3">
            <div>
              <Label className="text-xs">{t('buy.bodyStyle')}</Label>
              <Select value={tempFilters.bodyStyle || 'all'} onValueChange={(value) => updateTempFilter('bodyStyle', value === 'all' ? undefined : value)}>
                <SelectTrigger>
                  <SelectValue placeholder={t('buy.selectBodyStyle')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('buy.allBodyStyles')}</SelectItem>
                  {BODY_STYLES.map((style) => (
                    <SelectItem key={style} value={style}>
                      {t(`type.${style}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label className="text-xs">{t('buy.fuelType')}</Label>
              <Select value={tempFilters.fuelType || 'all'} onValueChange={(value) => updateTempFilter('fuelType', value === 'all' ? undefined : value)}>
                <SelectTrigger>
                  <SelectValue placeholder={t('buy.selectFuelType')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('buy.allFuelTypes')}</SelectItem>
                  {FUEL_TYPES.map((fuel) => (
                    <SelectItem key={fuel} value={fuel}>
                      {t(`fuel.${fuel}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label className="text-xs">{t('buy.transmission')}</Label>
              <Select value={tempFilters.transmission || 'all'} onValueChange={(value) => updateTempFilter('transmission', value === 'all' ? undefined : value)}>
                <SelectTrigger>
                  <SelectValue placeholder={t('buy.selectTransmission')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('buy.allTransmissions')}</SelectItem>
                  {TRANSMISSIONS.map((trans) => (
                    <SelectItem key={trans} value={trans}>
                      {t(`transmission.${trans}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Features */}
        <AccordionItem value="features">
          <AccordionTrigger className="text-sm">{t('buy.features')}</AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 gap-2">
              {AVAILABLE_FEATURES.map((feature) => (
                <div key={feature} className="flex items-center space-x-2">
                  <Checkbox
                    id={feature}
                    checked={tempFilters.features?.includes(feature) || false}
                    onCheckedChange={() => toggleFeature(feature)}
                  />
                  <Label htmlFor={feature} className="text-xs">
                    {t(`features.${feature.toLowerCase().replace(/\s+/g, '')}`)}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Apply Filters Button */}
      <Button 
        onClick={applyFilters}
        className="w-full bg-[#FF6107] hover:bg-[#E55A06] text-white py-3 rounded-lg font-medium"
      >
        {t('buy.applyFilters')}
      </Button>

      {/* Active Filters */}
      {Object.keys(filters).length > 0 && (
        <div className="space-y-2">
          <Label className="text-sm">{t('buy.activeFilters')}</Label>
          <div className="flex flex-wrap gap-1">
            {Object.entries(filters).map(([key, value]) => {
              if (!value || (Array.isArray(value) && value.length === 0)) return null;
              
              const displayValue = Array.isArray(value) 
                ? value.join(', ') 
                : typeof value === 'string' 
                  ? t(`${key}.${value}`) || value
                  : value.toString();
              
              return (
                <Badge key={key} variant="secondary" className="text-xs">
                  {t(`buy.${key}`)}: {displayValue}
                </Badge>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <SEO
        title={t('seo.buy.title')}
        description={t('seo.buy.description')}
      />
      
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <main>
          {/* Hero Section */}
          <section className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {t('buy.heroTitle')}
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                {t('buy.heroSubtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-orange-primary hover:bg-orange-600"
                  onClick={() => document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <CarIcon className="mr-2 h-5 w-5" />
                  {t('buy.selectYourCar')}
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  {t('buy.browseAllCars')}
                </Button>
              </div>
            </div>
          </section>

          {/* Listings Section */}
          <section id="listings" className="py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Desktop Filters */}
                <aside className="hidden lg:block w-80 flex-shrink-0">
                  <Card>
                    <CardContent className="p-6">
                      <FiltersComponent />
                    </CardContent>
                  </Card>
                </aside>

                {/* Mobile Filter Toggle */}
                <div className="lg:hidden">
                  <Sheet open={showMobileFilters} onOpenChange={setShowMobileFilters}>
                    <SheetTrigger asChild>
                      <Button variant="outline" className="w-full">
                        <SlidersHorizontal className="mr-2 h-4 w-4" />
                        {t('buy.filters')}
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80">
                      <SheetHeader>
                        <SheetTitle>{t('buy.filters')}</SheetTitle>
                        <SheetDescription>
                          {t('buy.filtersDescription')}
                        </SheetDescription>
                      </SheetHeader>
                      <FiltersComponent isMobile />
                    </SheetContent>
                  </Sheet>
                </div>

                {/* Main Content */}
                <div className="flex-1">
                  {/* Results Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-semibold text-gray-900">
                        {isLoading ? t('buy.loading') : t('buy.results', { count: carsData?.length || 0 })}
                      </h2>
                      {!isLoading && carsData && (
                        <p className="text-gray-600 text-sm mt-1">
                          {t('buy.showingResults', { 
                            from: 1, 
                            to: carsData.length, 
                            total: carsData.length 
                          })}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Error State */}
                  {error && (
                    <Card className="p-8 text-center">
                      <p className="text-red-600 mb-4">{t('buy.errorLoading')}</p>
                      <Button onClick={() => window.location.reload()}>
                        {t('buy.tryAgain')}
                      </Button>
                    </Card>
                  )}

                  {/* Loading State */}
                  {isLoading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <Card key={i} className="overflow-hidden">
                          <Skeleton className="w-full h-48" />
                          <div className="p-4 space-y-3">
                            <Skeleton className="h-6 w-3/4" />
                            <Skeleton className="h-8 w-1/2" />
                            <div className="space-y-2">
                              <Skeleton className="h-4 w-full" />
                              <Skeleton className="h-4 w-full" />
                              <Skeleton className="h-4 w-3/4" />
                            </div>
                            <Skeleton className="h-10 w-full" />
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}

                  {/* Cars Grid */}
                  {!isLoading && carsData && carsData.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {carsData.map((car: Car) => (
                        <CarCard key={car.id} car={car} />
                      ))}
                    </div>
                  )}

                  {/* No Results */}
                  {!isLoading && carsData && carsData.length === 0 && (
                    <Card className="p-12 text-center">
                      <CarIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {t('buy.noResults')}
                      </h3>
                      <p className="text-gray-600 mb-6">
                        {t('buy.noResultsDescription')}
                      </p>
                      <Button onClick={clearFilters}>
                        {t('buy.clearFilters')}
                      </Button>
                    </Card>
                  )}

                  {/* Load More (Future Implementation) */}
                  {!isLoading && carsData && carsData.length > 0 && (
                    <div className="mt-12 text-center">
                      <Button 
                        variant="outline" 
                        size="lg"
                        onClick={() => setPage(prev => prev + 1)}
                      >
                        {t('buy.loadMore')}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}