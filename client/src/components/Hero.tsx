import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Search, Car as CarIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { popularMakesInCostaRica, carMakes } from '@/lib/car-makes';
import { carModelsByMake } from '@/lib/car-models';
import { CarLogo } from '@/components/CarLogo';
import heroBackground from '@assets/pexels-kokorevas-29847092_1754091643782.jpg';

const FUEL_TYPES = ['gasoline', 'diesel', 'electric', 'hybrid'];

export default function Hero() {
  const { t } = useTranslation();
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [searchForm, setSearchForm] = useState({
    make: '',
    model: '',
    priceMax: '',
    year: '',
    mileageMax: '',
    fuelType: ''
  });

  // Generate year options from current year down to 1960
  const yearOptions = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let year = currentYear; year >= 1960; year--) {
      years.push(year.toString());
    }
    return years;
  }, []);

  // Get available models based on selected make
  const availableModels = useMemo(() => {
    if (!searchForm.make || searchForm.make === 'all') return [];
    return carModelsByMake[searchForm.make] || [];
  }, [searchForm.make]);

  // Format number with thousand separators
  const formatNumber = (value: string) => {
    if (!value) return '';
    const number = value.replace(/[^\d]/g, '');
    return number.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Handle price input with formatting
  const handlePriceChange = (value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');
    setSearchForm({...searchForm, priceMax: numericValue});
  };

  // Handle mileage input with formatting
  const handleMileageChange = (value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');
    setSearchForm({...searchForm, mileageMax: numericValue});
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to buy page with search parameters
    const params = new URLSearchParams();
    if (searchForm.make && searchForm.make !== 'all') {params.set('make', searchForm.make);}
    if (searchForm.model && searchForm.model !== 'all') {params.set('model', searchForm.model);}
    if (searchForm.priceMax) {params.set('maxPrice', searchForm.priceMax);}
    if (searchForm.year) {params.set('minYear', searchForm.year);}
    if (searchForm.mileageMax) {params.set('maxMileage', searchForm.mileageMax);}
    if (searchForm.fuelType && searchForm.fuelType !== 'all') {params.set('fuelType', searchForm.fuelType);}

    const queryString = params.toString();
    window.location.href = `/buy${queryString ? `?${queryString}` : ''}`;
  };

  return (
    <section
      className="h-screen flex flex-col justify-center relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 h-full flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center h-full lg:h-auto">
          {/* Left Panel - Search Form */}
          <div className="space-y-6 lg:space-y-8">
            <div className="space-y-3 pt-4 sm:pt-6 lg:pt-0">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight drop-shadow-lg">
                Encuentra tu Auto Perfecto en Costa Rica
              </h1>
              <p className="text-lg sm:text-xl text-white leading-normal drop-shadow-md">
                Explora miles de autos de concesionarios y particulares confiables
              </p>
            </div>

            {/* Filter Form */}
            <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 space-y-4 lg:space-y-6">
              <form onSubmit={handleSearchSubmit} className="space-y-4 lg:space-y-6">
                {/* Main Filters - Always Visible */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {/* Marca */}
                  <div className="space-y-1.5">
                    <Label className="text-xs sm:text-sm font-medium text-gray-700">Marca</Label>
                    <Select
                      value={searchForm.make}
                      onValueChange={(value) => {
                        setSearchForm({...searchForm, make: value, model: ''}); // Reset model when make changes
                      }}
                    >
                      <SelectTrigger className="h-10 sm:h-12 text-sm">
                        <SelectValue placeholder="Cualquier Marca" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        <SelectItem value="all">Cualquier Marca</SelectItem>
                        
                        {/* Popular Makes Section */}
                        <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 bg-gray-50">
                          Popular en Costa Rica
                        </div>
                        {popularMakesInCostaRica.map((make) => {
                          const makeObj = typeof make === 'object' ? make : { value: make, label: make };
                          return (
                            <SelectItem key={`popular-${makeObj.value}`} value={makeObj.value}>
                              <div className="flex items-center space-x-3">
                                <CarLogo make={makeObj.label} size={16} />
                                <span>{makeObj.label}</span>
                              </div>
                            </SelectItem>
                          );
                        })}
                        
                        {/* Separator */}
                        <div className="my-1 h-px bg-gray-200" />
                        
                        {/* All Makes Section */}
                        <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 bg-gray-50">
                          Todas las Marcas
                        </div>
                        {carMakes.filter(make => !popularMakesInCostaRica.includes(make)).map((make) => (
                          <SelectItem key={`all-${make}`} value={make}>
                            <div className="flex items-center space-x-3">
                              <CarLogo make={make} size={16} />
                              <span>{make}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Modelo */}
                  <div className="space-y-1.5">
                    <Label className="text-xs sm:text-sm font-medium text-gray-700">Modelo</Label>
                    <Select
                      value={searchForm.model}
                      onValueChange={(value) => setSearchForm({...searchForm, model: value})}
                      disabled={!searchForm.make || searchForm.make === 'all'}
                    >
                      <SelectTrigger className="h-10 sm:h-12 text-sm">
                        <SelectValue placeholder={
                          !searchForm.make || searchForm.make === 'all' 
                            ? "Selecciona marca primero" 
                            : "Cualquier Modelo"
                        } />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        <SelectItem value="all">Cualquier Modelo</SelectItem>
                        {availableModels.map((model) => (
                          <SelectItem key={model} value={model}>
                            {model}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Precio Máximo */}
                  <div className="space-y-1.5">
                    <Label className="text-xs sm:text-sm font-medium text-gray-700">Precio Máximo</Label>
                    <div className="relative">
                      <Input
                        type="text"
                        placeholder="Cualquier Precio"
                        value={formatNumber(searchForm.priceMax)}
                        onChange={(e) => handlePriceChange(e.target.value)}
                        className="h-10 sm:h-12 text-sm pl-8 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500 text-sm pointer-events-none">
                        ₡
                      </span>
                    </div>
                  </div>

                  {/* Año */}
                  <div className="space-y-1.5">
                    <Label className="text-xs sm:text-sm font-medium text-gray-700">Año</Label>
                    <Select
                      value={searchForm.year}
                      onValueChange={(value) => setSearchForm({...searchForm, year: value})}
                    >
                      <SelectTrigger className="h-10 sm:h-12 text-sm">
                        <SelectValue placeholder="Cualquier Año" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        <SelectItem value="all">Cualquier Año</SelectItem>
                        {yearOptions.map((year) => (
                          <SelectItem key={year} value={year}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Show More Link */}
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setShowMoreFilters(!showMoreFilters)}
                    className="text-blue-primary hover:text-blue-700 underline hover:no-underline text-xs sm:text-sm font-medium transition-colors"
                  >
                    {showMoreFilters ? 'Mostrar menos' : 'Mostrar más'}
                  </button>
                </div>

                {/* Expanded Filters */}
                {showMoreFilters && (
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-3 border-t border-gray-100">
                    {/* Kilometraje */}
                    <div className="space-y-1.5">
                      <Label className="text-xs sm:text-sm font-medium text-gray-700">Kilometraje Máximo</Label>
                      <div className="relative">
                        <Input
                          type="text"
                          placeholder="Cualquier Kilometraje"
                          value={formatNumber(searchForm.mileageMax)}
                          onChange={(e) => handleMileageChange(e.target.value)}
                          className="h-10 sm:h-12 text-sm pr-8 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs pointer-events-none">
                          km
                        </span>
                      </div>
                    </div>

                    {/* Tipo de Combustible */}
                    <div className="space-y-1.5">
                      <Label className="text-xs sm:text-sm font-medium text-gray-700">Tipo de Combustible</Label>
                      <Select
                        value={searchForm.fuelType}
                        onValueChange={(value) => setSearchForm({...searchForm, fuelType: value})}
                      >
                        <SelectTrigger className="h-10 sm:h-12 text-sm">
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
                  type="submit"
                  size="lg"
                  className="w-full h-10 sm:h-12 bg-orange-primary hover:bg-orange-600 text-white font-medium text-base sm:text-lg"
                >
                  <Search className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  Search Cars
                </Button>
              </form>
            </div>
          </div>

          {/* Right Panel - Empty Space */}
          <div className="hidden lg:block">
            <div className="relative h-[600px]">
              {/* Empty space for future content */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
