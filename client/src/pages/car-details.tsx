import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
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
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/Header";
import { type Car } from "@shared/schema";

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
  const { id } = useParams();
  const [, navigate] = useLocation();
  const { t } = useTranslation();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Mock car data based on the screenshot
  const carData: Car = {
    id: id || "1",
    title: "2022 BMW X2 M35i - Like New",
    make: "BMW",
    model: "X2 M35i",
    year: 2022,
    price: "45000",
    mileage: 22500,
    transmission: "Automatic",
    imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    description: "Excellent condition BMW X2 M35i with all premium features. Well maintained with full service history. Perfect for Costa Rican roads.",
    features: ["AWD", "Premium Audio", "Navigation", "Leather Seats", "Sunroof", "Backup Camera", "Bluetooth", "Climate Control"],
    status: "available",
    userId: "seller-123",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  // Mock seller data
  const sellerData: UserData = {
    user: {
      id: "seller-123",
      email: "carlos.mendez@email.com",
      role: "agency",
      firstName: "Carlos",
      lastName: "Méndez",
      phone: "+506 8888-9999"
    },
    agency: {
      id: "agency-1",
      name: "Auto Premium Costa Rica",
      logoUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      address: "Avenida Central 123",
      provincia: "San José",
      canton: "San José",
      contactEmail: "ventas@autopremium.cr",
      contactPhone: "+506 2222-3333",
      whatsapp: "+506 8888-9999",
      website: "www.autopremium.cr",
      description: "Concesionario especializado en vehículos premium con más de 15 años de experiencia en Costa Rica.",
      isTrialActive: false,
      trialEndsAt: ""
    }
  };

  // Mock images for the carousel
  const carImages = [
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    "https://images.unsplash.com/photo-1549924231-f129b911e442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    "https://images.unsplash.com/photo-1544829099-b9a0c5303bea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  ];

  const formatPrice = (price: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(parseFloat(price));
  };

  const formatMileage = (mileage: number) => {
    return mileage.toLocaleString() + " km";
  };

  const additionalSpecs = [
    { icon: CarIcon, label: "Carrocería", value: "Crossover" },
    { icon: Shield, label: "Airbags", value: "Curtain, Frontal, Knee, Side-Impact" },
    { icon: Settings, label: "Climatización", value: "Multi-Zone Climate Control" },
    { icon: Fuel, label: "Color", value: "Storm Bay" },
    { icon: CarIcon, label: "Número de Puertas", value: "5-Door" },
    { icon: Gauge, label: "Capacidad Cúbica", value: "2.0L" },
    { icon: Settings, label: "Clase de Emisión", value: "Euro6" },
    { icon: Settings, label: "Caja de Cambios", value: "Automatic" },
    { icon: Gauge, label: "Kilometraje", value: "22500" },
    { icon: User, label: "Número de Asientos", value: "5" },
    { icon: Shield, label: "Sensores de Aparcamiento", value: "Frontal, Rearview Camera, Side Mirrors" },
    { icon: Gauge, label: "Potencia", value: "225 HP" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content - Images and Details */}
          <div className="lg:col-span-3">
            {/* Image Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              {/* Thumbnail Images */}
              <div className="md:col-span-1 order-2 md:order-1">
                <div className="grid grid-cols-4 md:grid-cols-1 gap-2">
                  {carImages.map((image, index) => (
                    <img
                      key={index}
                      src={image}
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
              </div>

              {/* Main Image */}
              <div className="md:col-span-3 order-1 md:order-2">
                <div className="relative">
                  <img
                    src={carImages[selectedImageIndex]}
                    alt={`${carData.make} ${carData.model}`}
                    className="w-full h-80 md:h-96 object-cover rounded-xl"
                  />
                  <Button
                    size="sm"
                    className="absolute top-4 right-4 bg-white/80 text-gray-700 hover:bg-white"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </Button>
                </div>
              </div>
            </div>

            {/* Car Title and Price */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {carData.year} {carData.make} {carData.model}
              </h1>
              <div className="text-4xl font-bold text-[#FF6107] mb-4">
                {formatPrice(carData.price)}
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="mr-1 h-4 w-4" />
                  {carData.year}
                </div>
                <div className="flex items-center">
                  <Gauge className="mr-1 h-4 w-4" />
                  {formatMileage(carData.mileage)}
                </div>
                <div className="flex items-center">
                  <Settings className="mr-1 h-4 w-4" />
                  {carData.transmission}
                </div>
              </div>
            </div>

            {/* Description */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Descripción</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  {carData.description}
                </p>
              </CardContent>
            </Card>

            {/* Additional Information */}
            <Card>
              <CardHeader>
                <CardTitle>Información Adicional</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {additionalSpecs.map((spec, index) => (
                    <div key={index} className="flex items-center justify-between py-2">
                      <div className="flex items-center text-gray-600">
                        <spec.icon className="mr-2 h-4 w-4 text-[#FF6107]" />
                        <span>{spec.label}</span>
                      </div>
                      <span className="text-[#0047FF] font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Seller Information Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Seller Profile Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    {sellerData.user.role === 'agency' ? (
                      <Building className="mr-2 h-5 w-5 text-[#FF6107]" />
                    ) : (
                      <User className="mr-2 h-5 w-5 text-[#FF6107]" />
                    )}
                    Información del Vendedor
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {sellerData.agency ? (
                    <>
                      {/* Agency Info */}
                      <div className="text-center">
                        {sellerData.agency.logoUrl && (
                          <img
                            src={sellerData.agency.logoUrl}
                            alt={sellerData.agency.name}
                            className="w-16 h-16 rounded-full mx-auto mb-3 object-cover cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => navigate(`/dealership/${sellerData.agency?.id}`)}
                          />
                        )}
                        <h3 
                          className="font-semibold text-gray-900 cursor-pointer hover:text-[#FF6107] transition-colors"
                          onClick={() => navigate(`/dealership/${sellerData.agency?.id}`)}
                        >
                          {sellerData.agency.name}
                        </h3>
                        <Badge variant="secondary" className="mt-1">
                          Agencia
                        </Badge>
                      </div>

                      <Separator />

                      {/* Contact Information */}
                      <div className="space-y-3">
                        {sellerData.agency.contactPhone && (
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
                  ) : (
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
                          Vendedor Individual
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
                  )}

                  <Separator />

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Button className="w-full bg-[#FF6107] hover:bg-[#E55A06] text-white">
                      <Phone className="mr-2 h-4 w-4" />
                      Llamar
                    </Button>
                    
                    {(sellerData.agency?.whatsapp || sellerData.user.phone) && (
                      <Button variant="outline" className="w-full">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        WhatsApp
                      </Button>
                    )}

                    <Button variant="outline" className="w-full">
                      <Mail className="mr-2 h-4 w-4" />
                      Enviar Email
                    </Button>

                    {sellerData.agency && (
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => navigate(`/dealership/${sellerData.agency?.id}`)}
                      >
                        <Building className="mr-2 h-4 w-4" />
                        Ver Agencia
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
                        Consejo de Seguridad
                      </h4>
                      <p className="text-sm text-amber-700">
                        Siempre verifica la identidad del vendedor y el vehículo antes de realizar cualquier transacción financiera.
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
  );
}