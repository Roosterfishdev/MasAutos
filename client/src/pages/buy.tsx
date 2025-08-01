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
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  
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

  // Get models for selected make
  const modelsForMake = useMemo(() => {
    if (!filters.make) return [];
    const makeData = popularMakesInCostaRica.find(m => 
      typeof m === 'object' && m.value === filters.make
    );
    return makeData && typeof makeData === 'object' && 'models' in makeData ? makeData.models : [];
  }, [filters.make]);

  // Update filters
  const updateFilter = (key: keyof Filters, value: any) => {
    setFilters(prev => {
      const newFilters = { ...prev, [key]: value };
      // Reset model when make changes
      if (key === 'make') {
        delete newFilters.model;
      }
      return newFilters;
    });
    setPage(1); // Reset to first page when filters change
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({});
    setSearchTerm("");
    setPage(1);
  };

  // Toggle feature filter
  const toggleFeature = (feature: string) => {
    setFilters(prev => {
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

      {/* Search */}
      <div className="space-y-2">
        <Label>{t('buy.search')}</Label>
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder={t('buy.searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label>{t('buy.priceRange')}</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder={t('buy.minPrice')}
            value={filters.minPrice || ''}
            onChange={(e) => updateFilter('minPrice', e.target.value ? Number(e.target.value) : undefined)}
          />
          <Input
            type="number"
            placeholder={t('buy.maxPrice')}
            value={filters.maxPrice || ''}
            onChange={(e) => updateFilter('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
          />
        </div>
      </div>

      {/* Mileage Range */}
      <div className="space-y-3">
        <Label>{t('buy.mileageRange')}</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder={t('buy.minMileage')}
            value={filters.minMileage || ''}
            onChange={(e) => updateFilter('minMileage', e.target.value ? Number(e.target.value) : undefined)}
          />
          <Input
            type="number"
            placeholder={t('buy.maxMileage')}
            value={filters.maxMileage || ''}
            onChange={(e) => updateFilter('maxMileage', e.target.value ? Number(e.target.value) : undefined)}
          />
        </div>
      </div>

      {/* Make & Model */}
      <div className="space-y-3">
        <Label>{t('buy.makeModel')}</Label>
        <Select value={filters.make || 'all'} onValueChange={(value) => updateFilter('make', value === 'all' ? undefined : value)}>
          <SelectTrigger>
            <SelectValue placeholder={t('buy.selectMake')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('buy.allMakes')}</SelectItem>
            {popularMakesInCostaRica.map((make) => {
              const makeObj = typeof make === 'object' ? make : { value: make, label: make };
              return (
                <SelectItem key={makeObj.value} value={makeObj.value}>
                  {makeObj.label}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
        
        {filters.make && (
          <Select value={filters.model || 'all'} onValueChange={(value) => updateFilter('model', value === 'all' ? undefined : value)}>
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
        )}
      </div>

      {/* Condition */}
      <div className="space-y-3">
        <Label>{t('buy.condition')}</Label>
        <Select value={filters.condition || 'all'} onValueChange={(value) => updateFilter('condition', value === 'all' ? undefined : value)}>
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

      {/* Accordions for less common filters */}
      <Accordion type="single" collapsible className="w-full">
        {/* Body & Drive */}
        <AccordionItem value="body-drive">
          <AccordionTrigger className="text-sm">{t('buy.bodyDrive')}</AccordionTrigger>
          <AccordionContent className="space-y-3">
            <div>
              <Label className="text-xs">{t('buy.bodyStyle')}</Label>
              <Select value={filters.bodyStyle || 'all'} onValueChange={(value) => updateFilter('bodyStyle', value === 'all' ? undefined : value)}>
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
              <Select value={filters.fuelType || 'all'} onValueChange={(value) => updateFilter('fuelType', value === 'all' ? undefined : value)}>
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
              <Select value={filters.transmission || 'all'} onValueChange={(value) => updateFilter('transmission', value === 'all' ? undefined : value)}>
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
                    checked={filters.features?.includes(feature) || false}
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
          {/* Hero Section - Split Screen */}
          <section className="bg-gray-50 min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Panel - Search Form */}
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                      Encuentra tu Auto Perfecto en Costa Rica
                    </h1>
                    <p className="text-xl text-gray-600 leading-relaxed">
                      Explora miles de autos de concesionarios y particulares confiables
                    </p>
                  </div>

                  {/* Filter Form */}
                  <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
                    {/* Main Filters - Always Visible */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Marca */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">Marca</Label>
                        <Select value={filters.make || 'all'} onValueChange={(value) => updateFilter('make', value === 'all' ? undefined : value)}>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Cualquier Marca" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Cualquier Marca</SelectItem>
                            {popularMakesInCostaRica.map((make) => {
                              const makeObj = typeof make === 'object' ? make : { value: make, label: make };
                              return (
                                <SelectItem key={makeObj.value} value={makeObj.value}>
                                  {makeObj.label}
                                </SelectItem>
                              );
                            })}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Modelo */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">Modelo</Label>
                        <Select 
                          value={filters.model || 'all'} 
                          onValueChange={(value) => updateFilter('model', value === 'all' ? undefined : value)}
                          disabled={!filters.make}
                        >
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Cualquier Modelo" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Cualquier Modelo</SelectItem>
                            {modelsForMake.map((model: string) => (
                              <SelectItem key={model} value={model}>
                                {model}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Precio Máximo */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">Precio Máximo</Label>
                        <Input
                          type="number"
                          placeholder="Cualquier Precio"
                          value={filters.maxPrice || ''}
                          onChange={(e) => updateFilter('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
                          className="h-12"
                        />
                      </div>

                      {/* Año */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">Año</Label>
                        <Input
                          type="number"
                          placeholder="Cualquier Año"
                          value={filters.minYear || ''}
                          onChange={(e) => updateFilter('minYear', e.target.value ? Number(e.target.value) : undefined)}
                          className="h-12"
                          min="1990"
                          max={new Date().getFullYear()}
                        />
                      </div>
                    </div>

                    {/* Show More Link */}
                    <div className="text-center">
                      <button
                        type="button"
                        onClick={() => setShowMoreFilters(!showMoreFilters)}
                        className="text-blue-primary hover:text-blue-700 underline hover:no-underline text-sm font-medium transition-colors"
                      >
                        {showMoreFilters ? 'Mostrar menos' : 'Mostrar más'}
                      </button>
                    </div>

                    {/* Expanded Filters */}
                    {showMoreFilters && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                        {/* Kilometraje */}
                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-gray-700">Kilometraje Máximo</Label>
                          <Input
                            type="number"
                            placeholder="Cualquier Kilometraje"
                            value={filters.maxMileage || ''}
                            onChange={(e) => updateFilter('maxMileage', e.target.value ? Number(e.target.value) : undefined)}
                            className="h-12"
                          />
                        </div>

                        {/* Tipo de Combustible */}
                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-gray-700">Tipo de Combustible</Label>
                          <Select value={filters.fuelType || 'all'} onValueChange={(value) => updateFilter('fuelType', value === 'all' ? undefined : value)}>
                            <SelectTrigger className="h-12">
                              <SelectValue placeholder="Cualquier Tipo" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">Cualquier Tipo</SelectItem>
                              {FUEL_TYPES.map((fuel) => (
                                <SelectItem key={fuel} value={fuel}>
                                  {t(`fuel.${fuel}`)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}

                    {/* Search Button */}
                    <Button 
                      size="lg" 
                      className="w-full h-12 bg-orange-primary hover:bg-orange-600 text-white font-medium text-lg"
                      onClick={() => document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      <Search className="mr-2 h-5 w-5" />
                      Search Cars
                    </Button>
                  </div>
                </div>

                {/* Right Panel - Lifestyle Image */}
                <div className="hidden lg:block">
                  <div className="relative h-[600px] bg-gradient-to-br from-blue-50 to-orange-50 rounded-2xl overflow-hidden">
                    {/* Placeholder for lifestyle image */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <CarIcon className="h-24 w-24 text-blue-primary mx-auto" />
                        <div className="space-y-2">
                          <h3 className="text-2xl font-bold text-gray-900">Tu Próximo Auto Te Espera</h3>
                          <p className="text-gray-600">Miles de opciones verificadas</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Decorative elements */}
                    <div className="absolute top-8 right-8 w-16 h-16 bg-orange-primary/20 rounded-full"></div>
                    <div className="absolute bottom-12 left-8 w-12 h-12 bg-blue-primary/20 rounded-full"></div>
                    <div className="absolute top-1/3 left-12 w-8 h-8 bg-orange-primary/30 rounded-full"></div>
                  </div>
                </div>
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