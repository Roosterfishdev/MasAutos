import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Search, Car as CarIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { popularMakesInCostaRica } from "@/lib/car-makes";

const FUEL_TYPES = ['gasoline', 'diesel', 'electric', 'hybrid'];

export default function Hero() {
  const { t } = useTranslation();
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [searchForm, setSearchForm] = useState({
    make: "",
    model: "",
    priceMax: "",
    year: "",
    mileageMax: "",
    fuelType: ""
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to buy page with search parameters
    const params = new URLSearchParams();
    if (searchForm.make && searchForm.make !== 'all') params.set('make', searchForm.make);
    if (searchForm.model && searchForm.model !== 'all') params.set('model', searchForm.model);
    if (searchForm.priceMax) params.set('maxPrice', searchForm.priceMax);
    if (searchForm.year) params.set('minYear', searchForm.year);
    if (searchForm.mileageMax) params.set('maxMileage', searchForm.mileageMax);
    if (searchForm.fuelType && searchForm.fuelType !== 'all') params.set('fuelType', searchForm.fuelType);
    
    const queryString = params.toString();
    window.location.href = `/buy${queryString ? `?${queryString}` : ''}`;
  };

  return (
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
              <form onSubmit={handleSearchSubmit} className="space-y-6">
                {/* Main Filters - Always Visible */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Marca */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Marca</Label>
                    <Select 
                      value={searchForm.make} 
                      onValueChange={(value) => setSearchForm({...searchForm, make: value})}
                    >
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
                    <Input
                      type="text"
                      placeholder="Cualquier Modelo"
                      value={searchForm.model}
                      onChange={(e) => setSearchForm({...searchForm, model: e.target.value})}
                      className="h-12"
                    />
                  </div>

                  {/* Precio Máximo */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Precio Máximo</Label>
                    <Input
                      type="number"
                      placeholder="Cualquier Precio"
                      value={searchForm.priceMax}
                      onChange={(e) => setSearchForm({...searchForm, priceMax: e.target.value})}
                      className="h-12"
                    />
                  </div>

                  {/* Año */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Año</Label>
                    <Input
                      type="number"
                      placeholder="Cualquier Año"
                      value={searchForm.year}
                      onChange={(e) => setSearchForm({...searchForm, year: e.target.value})}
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
                        value={searchForm.mileageMax}
                        onChange={(e) => setSearchForm({...searchForm, mileageMax: e.target.value})}
                        className="h-12"
                      />
                    </div>

                    {/* Tipo de Combustible */}
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Tipo de Combustible</Label>
                      <Select 
                        value={searchForm.fuelType} 
                        onValueChange={(value) => setSearchForm({...searchForm, fuelType: value})}
                      >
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
                  type="submit"
                  size="lg" 
                  className="w-full h-12 bg-orange-primary hover:bg-orange-600 text-white font-medium text-lg"
                >
                  <Search className="mr-2 h-5 w-5" />
                  Search Cars
                </Button>
              </form>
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
  );
}
