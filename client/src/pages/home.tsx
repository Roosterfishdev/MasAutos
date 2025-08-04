import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CarCard from '@/components/CarCard';
import Stats from '@/components/Stats';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { useQuery } from '@tanstack/react-query';
import { type Car } from '@shared/schema';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AlertCircle, Car as CarIcon, Truck, ArrowRight, ChevronLeft, ChevronRight, Calendar, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { popularMakesInCostaRica } from '@/lib/car-makes';
import { CarLogo } from '@/components/CarLogo';
import { generateWebsiteStructuredData } from '@/utils/seo';

// Vehicle types data with icons
const vehicleTypes = [
  { type: 'suv', icon: CarIcon, name: 'SUV' },
  { type: 'smallsuv', icon: CarIcon, name: 'Small SUV' },
  { type: 'pickup4x4', icon: Truck, name: '4x4 Pickup' },
  { type: 'pickup4x2', icon: Truck, name: '4x2 Pickup' },
  { type: 'sedan', icon: CarIcon, name: 'Sedan' },
  { type: 'hatchback', icon: CarIcon, name: 'Hatchback' },
  { type: 'crossover', icon: CarIcon, name: 'Crossover' },
  { type: 'convertible', icon: CarIcon, name: 'Convertible' },
  { type: 'van', icon: Truck, name: 'Van' },
  { type: 'coupe', icon: CarIcon, name: 'Coupe' },
];

// Blog posts data
const blogPosts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80',
    titleKey: 'blog.post1.title',
    excerptKey: 'blog.post1.excerpt'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bac6861d75?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80',
    titleKey: 'blog.post2.title',
    excerptKey: 'blog.post2.excerpt'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80',
    titleKey: 'blog.post3.title',
    excerptKey: 'blog.post3.excerpt'
  }
];

export default function Home() {
  const { t } = useTranslation();
  const { data: cars, isLoading, error } = useQuery<Car[]>({
    queryKey: ['/api/cars'],
  });

  return (
    <>
      <SEO structuredData={generateWebsiteStructuredData()} />
      <div className="min-h-screen bg-white">
        <Header />
        <Hero />

        {/* Featured Cars Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            {/* Title and Description - Always Stacked on Left */}
            <div className="mb-4">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{t('home.featuredCars')}</h3>
              <p className="text-gray-600 text-sm sm:text-base">{t('home.featuredDescription')}</p>
            </div>
            
            {/* Filter - Right Aligned on Mobile */}
            <div className="flex justify-end">
              <div className="flex items-center space-x-2 sm:space-x-4">
                <span className="text-xs sm:text-sm text-gray-500">{t('common.sortBy')}:</span>
                <select className="border border-gray-300 rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm focus:ring-2 focus:ring-blue-primary focus:border-transparent">
                  <option>{t('sort.priceLowToHigh')}</option>
                  <option>{t('sort.priceHighToLow')}</option>
                  <option>{t('sort.yearNewestFirst')}</option>
                  <option>{t('sort.mileageLowToHigh')}</option>
                </select>
              </div>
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

      {/* Browse by Vehicle Type Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">{t('browse.byType')}</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('browse.byTypeDesc')}</p>
          </div>

          {/* Horizontal scroll for vehicle types */}
          <div className="flex overflow-x-auto pb-4 space-x-4 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible">
            {vehicleTypes.map((vehicle, index) => {
              const IconComponent = vehicle.icon;
              return (
                <div
                  key={index}
                  className="flex-shrink-0 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 w-40 lg:w-auto"
                  onClick={() => window.location.href = `/buy?bodyStyle=${encodeURIComponent(vehicle.type)}`}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-[#FF6107]" />
                    </div>
                    <h4 className="font-medium text-gray-900">{t(`type.${vehicle.type}`) || vehicle.name}</h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Browse by Manufacturer Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">{t('browse.byManufacturer')}</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('browse.byManufacturerDesc')}</p>
          </div>

          {/* Popular manufacturers grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
            {popularMakesInCostaRica.slice(0, 14).map((make, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors cursor-pointer border border-gray-200"
                onClick={() => window.location.href = `/buy?make=${encodeURIComponent(make)}`}
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                    <CarLogo make={make} size={24} />
                  </div>
                  <p className="text-sm font-medium text-gray-900 truncate">{make}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" className="text-[#FF6107] border-[#FF6107] hover:bg-[#FF6107] hover:text-white">
              {t('browse.viewAll')} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">{t('blog.title')}</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('blog.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={t(post.titleKey)}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{new Date().toLocaleDateString()}</span>
                    <User className="h-4 w-4 ml-4 mr-2" />
                    <span>MasAutos</span>
                  </div>
                  <h4 className="font-semibold text-lg text-gray-900 mb-3 line-clamp-2">
                    {t(post.titleKey)}
                  </h4>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {t(post.excerptKey)}
                  </p>
                  <Button variant="ghost" className="text-[#FF6107] hover:text-[#E55A06] p-0">
                    {t('blog.readMore')} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">{t('faq.title')}</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('faq.subtitle')}</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {[1, 2, 3, 4, 5].map((num) => (
              <AccordionItem key={num} value={`item-${num}`} className="border border-gray-200 rounded-lg">
                <AccordionTrigger className="px-6 py-4 text-left hover:no-underline hover:bg-gray-50">
                  <span className="font-medium text-gray-900">{t(`faq.q${num}`)}</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-gray-600">
                  {t(`faq.a${num}`)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Stats />
        <Footer />
      </div>
    </>
  );
}
