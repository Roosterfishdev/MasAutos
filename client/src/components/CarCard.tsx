import { type Car } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { useLocation } from "wouter";
import CarImageCarousel from "@/components/CarImageCarousel";
import { generateCarSlug } from "@/utils/seo";
import { useComparison } from "@/contexts/ComparisonContext";
import { useLikes } from "@/contexts/LikesContext";
import { useAuthModal } from "@/hooks/useAuthModal";
import { useAuth } from "@/contexts/AuthContext";
import { BarChart3, Check, Gauge, Calendar, Award, Heart } from "lucide-react";
import AuthModal from "@/components/AuthModal";
import { PriceDisplay } from "@/components/PriceDisplay";

interface CarCardProps {
  car: Car;
}

function getStatusBadge(features: string[]) {
  if (features.includes("Certified")) return { text: "Certified", variant: "default" as const };
  if (features.includes("Popular")) return { text: "Popular", variant: "secondary" as const };
  if (features.includes("Great Deal")) return { text: "Great Deal", variant: "destructive" as const };
  if (features.includes("New")) return { text: "New", variant: "default" as const };
  if (features.includes("Luxury")) return { text: "Luxury", variant: "outline" as const };
  if (features.includes("Electric")) return { text: "Electric", variant: "default" as const };
  if (features.includes("AWD")) return { text: "AWD", variant: "secondary" as const };
  if (features.includes("4WD")) return { text: "4WD", variant: "destructive" as const };
  return null;
}

export default function CarCard({ car }: CarCardProps) {
  const { t } = useTranslation();
  const [, navigate] = useLocation();
  const [location] = useLocation();
  const { addToCompare, removeFromCompare, isInCompare, compareVehicles } = useComparison();
  const { toggleLike, isLiked } = useLikes();
  const { user } = useAuth();
  const { isOpen, openModal, closeModal, handleAuthSuccess, returnUrl } = useAuthModal();
  const statusBadge = getStatusBadge(car.features || []);
  
  const carSlug = generateCarSlug(car);
  const isInComparison = isInCompare(car.id);
  const canAddToCompare = compareVehicles.length < 4;

  // Format engine size from cc to L (e.g., 2000cc -> 2.0L)
  const formatEngineSize = (engineSize: number) => {
    if (!engineSize) return null;
    const liters = (engineSize / 1000).toFixed(1);
    return `${liters}L`;
  };

  return (
    <div 
      className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
      onClick={(e) => {
        // Check if a modal is open - if so, don't navigate
        const authModal = document.querySelector('[data-auth-modal]');
        const isModalOpen = authModal && window.getComputedStyle(authModal).display !== 'none';
        
        if (isModalOpen) {
          console.log('🚫 MODAL OPEN - preventing card navigation');
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        
        console.log('🚗 CAR CARD CLICKED - navigating to:', `/car/${carSlug}`);
        navigate(`/car/${carSlug}`)
      }}
    >
      <CarImageCarousel
        images={car.images || []}
        alt={`${car.year} ${car.make} ${car.model}`}
        className="w-full"
      />
      
      <div className="p-4">
        {/* Title */}
        <div className="flex justify-between items-start mb-3">
          <h4 className="text-lg font-semibold text-gray-900">
            {car.make} {car.model} <span className="text-[#FF6107]">|</span> {car.year}
          </h4>
          {statusBadge && (
            <Badge variant={statusBadge.variant} className="text-xs">
              {statusBadge.text}
            </Badge>
          )}
        </div>
        
        {/* Price with larger USD text */}
        <div className="mb-4">
          <PriceDisplay 
            price={parseFloat(car.price)} 
            currency={(car.currency as 'USD' | 'CRC') || 'CRC'} 
            primaryClassName="text-xl font-bold text-gray-900"
            secondaryClassName="text-base text-gray-600"
          />
        </div>
        
        {/* Car details with icons */}
        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Gauge className="h-4 w-4 mr-1 text-blue-500" />
              <span>{t('car.mileage')}:</span>
            </div>
            <span className="font-medium">{car.mileage.toLocaleString()} km</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1 text-blue-500" />
              <span>{t('car.year')}:</span>
            </div>
            <span className="font-medium">{car.year}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Award className="h-4 w-4 mr-1 text-blue-500" />
              <span>{t('car.condition')}:</span>
            </div>
            <span className="font-medium">{t(`condition.${car.condition}`)}</span>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-gray-200 my-3"></div>
        
        {/* Additional info with orange dots */}
        <div className="flex items-center text-sm text-gray-600 mb-4 flex-wrap">
          <span>{t(`transmission.${car.transmission}`)}</span>
          <span className="mx-2 text-[#FF6107]">•</span>
          <span>{t(`fuel.${car.fuelType}`)}</span>
          {car.engineSize && (
            <>
              <span className="mx-2 text-[#FF6107]">•</span>
              <span>{formatEngineSize(Number(car.engineSize))}</span>
            </>
          )}
        </div>
        
        {/* Action buttons */}
        <div className="flex gap-2">
          <Button 
            className="flex-1 bg-[#FF6107] hover:bg-[#E55A06] text-white py-2 rounded-lg font-medium transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/car/${carSlug}`);
            }}
          >
            {t('car.viewDetails')}
          </Button>
          
          <Button
            variant="outline"
            className={`px-3 py-2 rounded-lg transition-colors ${
              isLiked(car.id)
                ? "bg-red-50 border-red-300 text-red-600 hover:bg-red-100" 
                : "border-gray-300 text-gray-600 hover:bg-gray-50"
            }`}
            onClick={(e) => {
              console.log('❤️ HEART BUTTON CLICKED');
              e.stopPropagation();
              if (user) {
                toggleLike(car.id);
              } else {
                toggleLike(car.id, () => openModal(location));
              }
            }}
          >
            <Heart className={`h-4 w-4 ${isLiked(car.id) ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          
          <Button
            variant={isInComparison ? "default" : "outline"}
            className={`px-3 py-2 rounded-lg transition-colors ${
              isInComparison 
                ? "bg-[#FF6107] text-white hover:bg-[#e5560a]" 
                : "border-[#FF6107] text-[#FF6107] hover:bg-[#FF6107] hover:text-white"
            } ${!canAddToCompare && !isInComparison ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              if (isInComparison) {
                removeFromCompare(car.id);
              } else if (canAddToCompare) {
                addToCompare(car);
              }
            }}
            disabled={!canAddToCompare && !isInComparison}
          >
            {isInComparison ? (
              <Check className="h-4 w-4" />
            ) : (
              <BarChart3 className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
      
      <AuthModal 
        isOpen={isOpen}
        onClose={closeModal}
        onSuccess={handleAuthSuccess}
        returnUrl={returnUrl}
      />
    </div>
  );
}
