import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Search, Car as CarIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { popularMakesInCostaRica } from '@/lib/car-makes';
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
            <div className="space-y-3 pt-16 sm:pt-20 lg:pt-0">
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
                      onValueChange={(value) => setSearchForm({...searchForm, make: value})}
                    >
                      <SelectTrigger className="h-10 sm:h-12 text-sm">
                        <SelectValue placeholder="Cualquier Marca" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Cualquier Marca</SelectItem>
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

                  {/* Modelo */}
                  <div className="space-y-1.5">
                    <Label className="text-xs sm:text-sm font-medium text-gray-700">Modelo</Label>
                    <Input
                      type="text"
                      placeholder="Cualquier Modelo"
                      value={searchForm.model}
                      onChange={(e) => setSearchForm({...searchForm, model: e.target.value})}
                      className="h-10 sm:h-12 text-sm"
                    />
                  </div>

                  {/* Precio Máximo */}
                  <div className="space-y-1.5">
                    <Label className="text-xs sm:text-sm font-medium text-gray-700">Precio Máximo</Label>
                    <Input
                      type="number"
                      placeholder="Cualquier Precio"
                      value={searchForm.priceMax}
                      onChange={(e) => setSearchForm({...searchForm, priceMax: e.target.value})}
                      className="h-10 sm:h-12 text-sm"
                    />
                  </div>

                  {/* Año */}
                  <div className="space-y-1.5">
                    <Label className="text-xs sm:text-sm font-medium text-gray-700">Año</Label>
                    <Input
                      type="number"
                      placeholder="Cualquier Año"
                      value={searchForm.year}
                      onChange={(e) => setSearchForm({...searchForm, year: e.target.value})}
                      className="h-10 sm:h-12 text-sm"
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
                      <Input
                        type="number"
                        placeholder="Cualquier Kilometraje"
                        value={searchForm.mileageMax}
                        onChange={(e) => setSearchForm({...searchForm, mileageMax: e.target.value})}
                        className="h-10 sm:h-12 text-sm"
                      />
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
