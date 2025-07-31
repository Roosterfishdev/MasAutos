import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CarCard from "@/components/CarCard";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";
import { useQuery } from "@tanstack/react-query";
import { type Car } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();
  const { data: cars, isLoading, error } = useQuery<Car[]>({
    queryKey: ["/api/cars"],
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      
      {/* Featured Cars Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">{t('home.featuredCars')}</h3>
              <p className="text-gray-600">{t('home.featuredDescription')}</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">{t('common.sortBy')}:</span>
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-primary focus:border-transparent">
                <option>{t('sort.priceLowToHigh')}</option>
                <option>{t('sort.priceHighToLow')}</option>
                <option>{t('sort.yearNewestFirst')}</option>
                <option>{t('sort.mileageLowToHigh')}</option>
              </select>
            </div>
          </div>

          {error && (
            <Alert className="mb-8">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                {t('error.failedToLoadCars')}
              </AlertDescription>
            </Alert>
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                  <Skeleton className="w-full h-48" />
                  <div className="p-5 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-8 w-1/2" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                    <Skeleton className="h-10 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : cars && cars.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {cars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
              
              <div className="text-center mt-12">
                <button className="bg-orange-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                  {t('home.loadMoreCars')}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No cars available at the moment.</p>
            </div>
          )}
        </div>
      </section>

      <Stats />
      <Footer />
    </div>
  );
}
