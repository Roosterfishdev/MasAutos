import { useState, useEffect } from 'react';
import { useParams, useLocation } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import SEO from '@/components/SEO';
import { generateCarStructuredData } from '@/utils/seo';

// Feature translation mapping
const getFeatureTranslation = (feature: string, t: any) => {
  const featureMap: { [key: string]: string } = {
    'Dirección Hidráulica/Electroasistida': t('feature.powerSteering'),
    'Cierre central': t('feature.centralLocking'),
    'Frenos ABS': t('feature.abs'),
    'Bolsa de aire': t('feature.airbags'),
    'Asientos eléctricos': t('feature.electricSeats'),
    'Vidrios tintados': t('feature.tintedWindows'),
    'Vidrios eléctricos': t('feature.electricWindows'),
    'Aire acondicionado': t('feature.airConditioning'),
    'Espejos eléctricos': t('feature.electricMirrors'),
    'Retrovisores auto-retractibles': t('feature.foldingMirrors'),
    'Luces de Xenón/Bixenón': t('feature.xenonLights'),
    'Control de radio en el volante': t('feature.steeringControls'),
    'Apple CarPlay': t('feature.carplay'),
    'Turbo': t('feature.turbo'),
    'Caja de cambios dual': t('feature.dualClutch'),
    'Radio con USB/AUX': t('feature.usbAux')
  };

  return featureMap[feature] || feature;
};
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  Star,
  Calendar,
  Gauge,
  Fuel,
  Settings,
  Car as CarIcon,
  User,
  Building,
  Shield,
  Clock,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Tag,
  Factory,
  FuelIcon,
  Palette,
  Heart,
  BarChart3,
  Home
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Header from '@/components/Header';
import CarImage from '@/components/CarImage';
import { PriceDisplay } from '@/components/PriceDisplay';
import { useLikes } from '@/contexts/LikesContext';
import { useComparison } from '@/contexts/ComparisonContext';
import { useAuth } from '@/contexts/AuthContext';
import { useAuthModal } from '@/hooks/useAuthModal';
import AuthModal from '@/components/AuthModal';
import { type Car } from '@shared/schema';

interface UserData {
  user: {
    id: string;
    email: string;
    role: string;
    firstName: string;
    lastName: string;
    phone?: string;
  };
  agency?: {
    id: string;
    name: string;
    logoUrl?: string;
    address?: string;
    provincia?: string;
    canton?: string;
    contactEmail?: string;
    contactPhone?: string;
    whatsapp?: string;
    website?: string;
    description?: string;
    isTrialActive: boolean;
    trialEndsAt: string;
  };
}

export default function CarDetails() {
  const { slug, id } = useParams<{ slug?: string; id?: string }>();
  const [, navigate] = useLocation();
  const { t } = useTranslation();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  
  // Like and comparison functionality
  const { toggleLike, isLiked } = useLikes();
  const { addToCompare, removeFromCompare, isInCompare, compareVehicles } = useComparison();
  const { user } = useAuth();
  const { isOpen, openModal, closeModal, handleAuthSuccess } = useAuthModal();

  // Extract car ID from slug or use direct ID (for backwards compatibility)
  const carId = slug ? slug.split('-').pop() : id;

  // Fetch real car data from API
  const { data: carData, isLoading: carLoading, error: carError } = useQuery({
    queryKey: ['/api/cars', carId],
    queryFn: async () => {
      const response = await fetch(`/api/cars/${carId}`);
      if (!response.ok) {
        throw new Error('Car not found');
      }
      return response.json();
    },
    enabled: !!carId
  });

  // Fetch seller data from API
  const { data: sellerData, isLoading: sellerLoading } = useQuery({
    queryKey: ['/api/auth/profile', carData?.userId],
    queryFn: async () => {
      const response = await fetch(`/api/auth/profile/${carData.userId}`);
      if (!response.ok) {
        throw new Error('Seller not found');
      }
      return response.json();
    },
    enabled: !!carData?.userId
  });

  // Handle keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSelectedImageIndex(prev => 
          prev === 0 ? (carData?.images?.length || 1) - 1 : prev - 1
        );
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSelectedImageIndex(prev => 
          prev === (carData?.images?.length || 1) - 1 ? 0 : prev + 1
        );
      }
    };

    if (isLightboxOpen) {
      document.addEventListener('keydown', handleKeyPress);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.body.style.overflow = 'unset';
    };
  }, [isLightboxOpen, carData?.images?.length]);

  // Generate SEO data
  const seoTitle = carData ? t('seo.carTitle', {
    year: carData.year,
    make: carData.make,
    model: carData.model,
    price: new Intl.NumberFormat('es-CR').format(parseFloat(carData.price)),
    currency: carData.currency
  }) : undefined;

  const seoDescription = carData ? t('seo.carDescription', {
    year: carData.year,
    make: carData.make,
    model: carData.model,
    condition: t(`condition.${carData.condition}`),
    mileage: new Intl.NumberFormat('es-CR').format(carData.mileage),
    price: new Intl.NumberFormat('es-CR').format(parseFloat(carData.price)),
    currency: carData.currency,
    type: t(`type.${carData.type}`),
    fuelType: t(`fuel.${carData.fuelType}`)
  }) : undefined;

  if (carLoading) {
    return (
      <>
        <SEO title="Cargando..." noIndex={true} />
        <div className="min-h-screen bg-gray-50">
          <Header />
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-3">
                  <div className="h-96 bg-gray-200 rounded-lg mb-8"></div>
                  <div className="space-y-4">
                    <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
                <div className="lg:col-span-1">
                  <div className="h-64 bg-gray-200 rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (carError || !carData) {
    return (
      <>
        <SEO title="Auto no encontrado" noIndex={true} />
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main className="max-w-7xl mx-auto px-4 py-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{t('car.notFound')}</h1>
            <p className="text-gray-600 mb-8">{t('car.notFoundDesc')}</p>
            <Button onClick={() => navigate('/')} className="bg-orange-primary hover:bg-orange-600">
              {t('common.backToHome')}
            </Button>
          </main>
        </div>
      </>
    );
  }

  const formatPrice = (price: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(parseFloat(price));
  };

  const formatMileage = (mileage: number) => {
    return mileage.toLocaleString() + ' km';
  };

  const additionalSpecs = [
    { icon: CarIcon, label: 'Carrocería', value: 'Crossover' },
    { icon: Shield, label: 'Airbags', value: 'Curtain, Frontal, Knee, Side-Impact' },
    { icon: Settings, label: 'Climatización', value: 'Multi-Zone Climate Control' },
    { icon: Fuel, label: 'Color', value: 'Storm Bay' },
    { icon: CarIcon, label: 'Número de Puertas', value: '5-Door' },
    { icon: Gauge, label: 'Capacidad Cúbica', value: '2.0L' },
    { icon: Settings, label: 'Clase de Emisión', value: 'Euro6' },
    { icon: Settings, label: 'Caja de Cambios', value: 'Automatic' },
    { icon: Gauge, label: 'Kilometraje', value: '22500' },
    { icon: User, label: 'Número de Asientos', value: '5' },
    { icon: Shield, label: 'Sensores de Aparcamiento', value: 'Frontal, Rearview Camera, Side Mirrors' },
    { icon: Gauge, label: 'Potencia', value: '225 HP' }
  ];

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={carData.images?.[0] || '/placeholder-car.jpg'}
        type="product"
        structuredData={generateCarStructuredData(carData, sellerData)}
      />
      <div className="min-h-screen bg-gray-50">
        <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t('common.back')}
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content - Images and Details */}
          <div className="lg:col-span-3">
            {/* Breadcrumbs */}
            <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
              <button
                onClick={() => navigate('/')}
                className="hover:text-orange-primary transition-colors flex items-center"
              >
                <Home className="w-4 h-4 mr-1" />
                {t('nav.home')}
              </button>
              <span>/</span>
              <button
                onClick={() => navigate('/buy')}
                className="hover:text-orange-primary transition-colors"
              >
                {t('nav.buy')}
              </button>
              <span>/</span>
              <button
                onClick={() => navigate(`/buy?make=${encodeURIComponent(carData.make)}`)}
                className="hover:text-orange-primary transition-colors"
              >
                {carData.make}
              </button>
              <span>/</span>
              <span className="text-gray-900 font-medium">
                {carData.year} {carData.model}
              </span>
            </nav>

            {/* Title Section */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {carData.year} {carData.make} {carData.model}
              </h1>
              <PriceDisplay
                price={parseFloat(carData.price)}
                currency={(carData.currency as 'USD' | 'CRC') || 'CRC'}
                primaryClassName="text-3xl font-bold text-orange-primary"
                secondaryClassName="text-lg text-gray-600"
              />
            </div>

            {/* Image Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              {/* Thumbnail Images */}
              <div className="md:col-span-1 order-2 md:order-1">
                {/* Mobile: Horizontal Grid */}
                <div className="grid grid-cols-4 gap-2 md:hidden">
                  {(carData.images || []).map((image: string, index: number) => (
                    <CarImage
                      key={index}
                      imagePath={image}
                      alt={`${carData.make} ${carData.model} view ${index + 1}`}
                      className={`w-full h-20 object-cover rounded-lg cursor-pointer border-2 transition-all ${
                        selectedImageIndex === index
                          ? 'border-[#FF6107]'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedImageIndex(index)}
                    />
                  ))}
                </div>
                
                {/* Desktop: Vertical Grid with Height Matching */}
                <div className="hidden md:block h-96">
                  <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 pr-1">
                    <div className="grid grid-cols-1 gap-2">
                      {(carData.images || []).map((image: string, index: number) => (
                        <CarImage
                          key={index}
                          imagePath={image}
                          alt={`${carData.make} ${carData.model} view ${index + 1}`}
                          className={`w-full h-24 object-cover rounded-lg cursor-pointer border-2 transition-all ${
                            selectedImageIndex === index
                              ? 'border-[#FF6107]'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => setSelectedImageIndex(index)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Image */}
              <div className="md:col-span-3 order-1 md:order-2">
                <div className="relative h-80 md:h-96">
                  <CarImage
                    imagePath={carData.images?.[selectedImageIndex] || carData.images?.[0] || ''}
                    alt={`${carData.make} ${carData.model}`}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <Button
                    size="sm"
                    className="absolute top-4 right-4 bg-white/80 text-gray-700 hover:bg-white"
                    onClick={() => setIsLightboxOpen(true)}
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </Button>
                </div>
              </div>
            </div>

            {/* Like & Compare Buttons */}
            <div className="flex justify-end gap-3 mb-8">
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  if (!user) {
                    openModal();
                  } else {
                    toggleLike(carData.id);
                  }
                }}
                className={`px-6 py-3 rounded-full border-2 transition-all ${
                  isLiked(carData.id)
                    ? 'border-red-400 bg-red-50 text-red-700 hover:bg-red-100'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Heart 
                  className={`w-5 h-5 mr-2 ${
                    isLiked(carData.id) ? 'fill-current' : ''
                  }`}
                />
                <span className="font-bold">
                  {isLiked(carData.id) ? t('likes.saved') : t('likes.save')}
                </span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  const isCurrentlyInCompare = isInCompare(carData.id);
                  if (isCurrentlyInCompare) {
                    removeFromCompare(carData.id);
                  } else if (compareVehicles.length < 4) {
                    addToCompare(carData);
                  }
                }}
                disabled={!isInCompare(carData.id) && compareVehicles.length >= 4}
                className={`px-6 py-3 rounded-full border-2 transition-all ${
                  isInCompare(carData.id)
                    ? 'border-blue-400 bg-blue-50 text-blue-700 hover:bg-blue-100'
                    : 'border-gray-300 hover:border-gray-400'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <BarChart3 className="w-5 h-5 mr-2" />
                <span className="font-bold">
                  {isInCompare(carData.id) ? t('comparison.inComparison') : t('comparison.compare')}
                </span>
              </Button>
            </div>

            {/* Lightbox Modal */}
            {isLightboxOpen && (
              <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
                <div className="relative w-full h-full max-w-7xl max-h-screen p-4">
                  <Button
                    onClick={() => setIsLightboxOpen(false)}
                    className="absolute top-4 right-4 z-60 bg-white/80 text-gray-700 hover:bg-white"
                    size="sm"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                  
                  <div className="relative w-full h-full flex items-center justify-center">
                    <img
                      src={carData.images?.[selectedImageIndex] || carData.images?.[0] || ''}
                      alt={`${carData.make} ${carData.model}`}
                      className="max-w-full max-h-full object-contain rounded-lg"
                    />
                    
                    {/* Navigation arrows */}
                    {(carData.images?.length || 0) > 1 && (
                      <>
                        <Button
                          onClick={() => setSelectedImageIndex(prev => 
                            prev === 0 ? (carData.images?.length || 1) - 1 : prev - 1
                          )}
                          className="absolute left-4 bg-white/80 text-gray-700 hover:bg-white"
                          size="sm"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </Button>
                        <Button
                          onClick={() => setSelectedImageIndex(prev => 
                            prev === (carData.images?.length || 1) - 1 ? 0 : prev + 1
                          )}
                          className="absolute right-4 bg-white/80 text-gray-700 hover:bg-white"
                          size="sm"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </Button>
                      </>
                    )}
                  </div>
                  
                  {/* Image counter */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/80 px-3 py-1 rounded-full text-sm text-gray-700">
                    {selectedImageIndex + 1} / {carData.images?.length || 1}
                  </div>
                </div>
              </div>
            )}

            {/* General Information Block */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>{t('car.generalInformation')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center">
                      <Tag className="h-4 w-4 text-gray-700 mr-2" />
                      <span className="text-gray-600">{t('car.make')}:</span>
                    </div>
                    <span className="font-medium text-gray-700">{carData.make}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center">
                      <CarIcon className="h-4 w-4 text-gray-700 mr-2" />
                      <span className="text-gray-600">{t('car.model')}:</span>
                    </div>
                    <span className="font-medium text-gray-700">{carData.model}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-700 mr-2" />
                      <span className="text-gray-600">{t('car.year')}:</span>
                    </div>
                    <span className="font-medium text-gray-700">{carData.year}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center">
                      <Gauge className="h-4 w-4 text-gray-700 mr-2" />
                      <span className="text-gray-600">{t('car.mileage')}:</span>
                    </div>
                    <span className="font-medium text-gray-700">{carData.mileage?.toLocaleString()} {t('car.miles')}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center">
                      <Shield className="h-4 w-4 text-gray-700 mr-2" />
                      <span className="text-gray-600">{t('car.condition')}:</span>
                    </div>
                    <span className="font-medium text-gray-700">
                      {carData.condition ? t(`condition.${carData.condition.toLowerCase().replace(/\s+/g, '')}`) || carData.condition : '-'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center">
                      <Factory className="h-4 w-4 text-gray-700 mr-2" />
                      <span className="text-gray-600">{t('car.type')}:</span>
                    </div>
                    <span className="font-medium text-gray-700">
                      {carData.type && carData.type !== 'undefined'
                        ? (t(`type.${carData.type.toLowerCase().replace(/\s+/g, '')}`) || carData.type)
                        : t('type.car')
                      }
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center">
                      <Fuel className="h-4 w-4 text-gray-700 mr-2" />
                      <span className="text-gray-600">{t('car.fuelType')}:</span>
                    </div>
                    <span className="font-medium text-gray-700">
                      {carData.fuelType && carData.fuelType !== 'undefined'
                        ? (t(`fuel.${carData.fuelType.toLowerCase()}`) || carData.fuelType)
                        : t('fuel.gasoline')
                      }
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center">
                      <Settings className="h-4 w-4 text-gray-700 mr-2" />
                      <span className="text-gray-600">{t('car.acceptsTrade')}:</span>
                    </div>
                    <span className="font-medium text-gray-700">{carData.acceptsTrade ? t('common.yes') : t('common.no')}</span>
                  </div>
                  {carData.plateNumber && (
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center">
                        <Shield className="h-4 w-4 text-gray-700 mr-2" />
                        <span className="text-gray-600">{t('car.plateNumber')}:</span>
                      </div>
                      <span className="font-medium text-gray-700">
                        {`***${carData.plateNumber.slice(-1)}`}
                      </span>
                    </div>
                  )}

                  {carData.transmission && (
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center">
                        <Settings className="h-4 w-4 text-gray-700 mr-2" />
                        <span className="text-gray-600">{t('car.transmission')}:</span>
                      </div>
                      <span className="font-medium text-gray-700">
                        {t(`transmission.${carData.transmission.toLowerCase()}`) || carData.transmission}
                      </span>
                    </div>
                  )}
                  {carData.engineSize && (
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center">
                        <Gauge className="h-4 w-4 text-gray-700 mr-2" />
                        <span className="text-gray-600">{t('car.engineSize')}:</span>
                      </div>
                      <span className="font-medium text-gray-700">{carData.engineSize}</span>
                    </div>
                  )}
                  {carData.exteriorColor && (
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center">
                        <Palette className="h-4 w-4 text-gray-700 mr-2" />
                        <span className="text-gray-600">{t('car.exteriorColor')}:</span>
                      </div>
                      <span className="font-medium text-gray-700">{carData.exteriorColor}</span>
                    </div>
                  )}
                  {carData.interiorColor && (
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center">
                        <Palette className="h-4 w-4 text-gray-700 mr-2" />
                        <span className="text-gray-600">{t('car.interiorColor')}:</span>
                      </div>
                      <span className="font-medium text-gray-700">{carData.interiorColor}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Characteristics Section */}
            {carData.features && carData.features.length > 0 && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>{t('car.characteristics')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {carData.features.map((feature: string, index: number) => (
                      <div key={index} className="flex items-center py-1">
                        <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                          <Check className="h-3 w-3 text-orange-primary" />
                        </div>
                        <span className="text-gray-700">{getFeatureTranslation(feature, t)}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Description */}
            {carData.description && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>{t('car.description')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">
                    {carData.description}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Seller Information Sidebar */}
          <div className="lg:col-span-1">
            {/* Spacer to align with main image */}
            <div className="hidden lg:block">
              <div className="h-32"></div> {/* Title section + price + margin to align with image */}
            </div>
            <div className="sticky top-8 space-y-6">
              {/* Seller Profile Card */}
              <Card>
                <CardContent className="space-y-4 pt-6">
                  {sellerLoading ? (
                    <div className="animate-pulse space-y-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto"></div>
                    </div>
                  ) : sellerData && sellerData.user && sellerData.user.role === 'agency' && sellerData.agency ? (
                    <>
                      {/* Agency Info */}
                      <div className="text-center">
                        {sellerData.agency?.logoUrl ? (
                          <img
                            src={sellerData.agency.logoUrl}
                            alt={sellerData.agency.name}
                            className="w-16 h-16 rounded-full mx-auto mb-3 object-cover cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => navigate(`/dealership/${sellerData.agency?.id}`)}
                          />
                        ) : (
                          <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-3 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors" onClick={() => navigate(`/dealership/${sellerData.agency?.id}`)}>
                            <Building className="h-8 w-8 text-gray-400" />
                          </div>
                        )}
                        <h3
                          className="font-semibold text-gray-900 cursor-pointer hover:text-[#FF6107] transition-colors"
                          onClick={() => navigate(`/dealership/${sellerData.agency?.id}`)}
                        >
                          {sellerData.agency?.name}
                        </h3>
                        <Badge variant="secondary" className="mt-1">
                          {t('seller.agency')}
                        </Badge>
                      </div>

                      <Separator />

                      {/* Contact Information */}
                      <div className="space-y-3">
                        {sellerData.agency?.contactPhone && (
                          <div className="flex items-center text-sm">
                            <Phone className="mr-2 h-4 w-4 text-[#FF6107]" />
                            <span>{sellerData.agency.contactPhone}</span>
                          </div>
                        )}

                        {sellerData.agency.whatsapp && (
                          <div className="flex items-center text-sm">
                            <MessageCircle className="mr-2 h-4 w-4 text-green-600" />
                            <span>{sellerData.agency.whatsapp}</span>
                          </div>
                        )}

                        {sellerData.agency.contactEmail && (
                          <div className="flex items-center text-sm">
                            <Mail className="mr-2 h-4 w-4 text-[#FF6107]" />
                            <span className="truncate">{sellerData.agency.contactEmail}</span>
                          </div>
                        )}

                        {sellerData.agency.website && (
                          <div className="flex items-center text-sm">
                            <Globe className="mr-2 h-4 w-4 text-[#FF6107]" />
                            <span className="truncate">{sellerData.agency.website}</span>
                          </div>
                        )}

                        {(sellerData.agency.provincia || sellerData.agency.canton) && (
                          <div className="flex items-center text-sm">
                            <MapPin className="mr-2 h-4 w-4 text-[#FF6107]" />
                            <span>
                              {sellerData.agency.canton && `${sellerData.agency.canton}, `}
                              {sellerData.agency.provincia}
                            </span>
                          </div>
                        )}
                      </div>

                      {sellerData.agency.description && (
                        <>
                          <Separator />
                          <p className="text-sm text-gray-600">
                            {sellerData.agency.description}
                          </p>
                        </>
                      )}
                    </>
                  ) : sellerData && sellerData.user && sellerData.user.role === 'individual' ? (
                    <>
                      {/* Individual Seller Info */}
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                          <User className="h-8 w-8 text-gray-400" />
                        </div>
                        <h3 className="font-semibold text-gray-900">
                          {sellerData.user.firstName} {sellerData.user.lastName}
                        </h3>
                        <Badge variant="outline" className="mt-1">
                          {t('seller.individual')}
                        </Badge>
                      </div>

                      <Separator />

                      <div className="space-y-3">
                        {sellerData.user.phone && (
                          <div className="flex items-center text-sm">
                            <Phone className="mr-2 h-4 w-4 text-[#FF6107]" />
                            <span>{sellerData.user.phone}</span>
                          </div>
                        )}

                        <div className="flex items-center text-sm">
                          <Mail className="mr-2 h-4 w-4 text-[#FF6107]" />
                          <span className="truncate">{sellerData.user.email}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center text-gray-500">
                      <p>{t('seller.infoNotAvailable')}</p>
                    </div>
                  )}

                  <Separator />

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Button className="w-full bg-[#FF6107] hover:bg-[#E55A06] text-white">
                      <Phone className="mr-2 h-4 w-4" />
                      {t('contact.call')}
                    </Button>

                    {(sellerData?.agency?.whatsapp || sellerData?.user?.phone) && (
                      <Button variant="outline" className="w-full">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        {t('contact.whatsapp')}
                      </Button>
                    )}

                    <Button variant="outline" className="w-full">
                      <Mail className="mr-2 h-4 w-4" />
                      {t('contact.sendEmail')}
                    </Button>

                    {sellerData?.agency && (
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => navigate(`/dealership/${sellerData.agency?.id}`)}
                      >
                        <Building className="mr-2 h-4 w-4" />
                        {t('contact.viewAgency')}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Safety Note */}
              <Card className="border-amber-200 bg-amber-50">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-2">
                    <Shield className="h-5 w-5 text-amber-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-amber-800 mb-1">
                        {t('safety.title')}
                      </h4>
                      <p className="text-sm text-amber-700">
                        {t('safety.message')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Auth Modal */}
    <AuthModal 
      isOpen={isOpen}
      onClose={closeModal}
      onAuthSuccess={handleAuthSuccess}
    />
    </>
  );
}