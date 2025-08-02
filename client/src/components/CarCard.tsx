import { type Car } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { useLocation } from "wouter";
import CarImage from "@/components/CarImage";
import { generateCarSlug } from "@/utils/seo";
import { useComparison } from "@/contexts/ComparisonContext";
import { BarChart3, Check } from "lucide-react";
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
  const { addToCompare, removeFromCompare, isInCompare, compareVehicles } = useComparison();
  const statusBadge = getStatusBadge(car.features || []);
  
  const carSlug = generateCarSlug(car);
  const isInComparison = isInCompare(car.id);
  const canAddToCompare = compareVehicles.length < 4;

  return (
    <div 
      className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
      onClick={() => navigate(`/car/${carSlug}`)}
    >
      <CarImage
        imagePath={car.images?.[0] || "https://images.unsplash.com/photo-1494976688502-611a91be24b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"}
        alt={`${car.year} ${car.make} ${car.model}`}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h4 className="text-lg font-semibold text-gray-900">
            {car.year} {car.make} {car.model}
          </h4>
          {statusBadge && (
            <Badge variant={statusBadge.variant} className="text-xs">
              {statusBadge.text}
            </Badge>
          )}
        </div>
        <div className="mb-3">
          <PriceDisplay 
            price={parseFloat(car.price)} 
            currency={(car.currency as 'USD' | 'CRC') || 'CRC'} 
            primaryClassName="text-xl font-bold text-gray-900"
            secondaryClassName="text-sm text-gray-600"
          />
        </div>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>{t('car.year')}:</span>
            <span className="text-blue-primary font-medium">{car.year}</span>
          </div>
          <div className="flex justify-between">
            <span>{t('car.mileage')}:</span>
            <span className="text-blue-primary font-medium">
              {car.mileage.toLocaleString()} {t('car.miles')}
            </span>
          </div>
          <div className="flex justify-between">
            <span>{t('car.condition')}:</span>
            <span className="text-blue-primary font-medium">{t(`condition.${car.condition}`)}</span>
          </div>
        </div>
        
        <div className="flex gap-2 mt-4">
          <Button 
            className="flex-1 bg-blue-primary text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/car/${carSlug}`);
            }}
          >
            {t('car.viewDetails')}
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
    </div>
  );
}
