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
  Building,
  User,
  Shield,
  ExternalLink,
  Navigation
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/Header";
import CarCard from "@/components/CarCard";
import { type Car } from "@shared/schema";

interface AgencyData {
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
  user: {
    id: string;
    email: string;
    role: string;
    firstName: string;
    lastName: string;
    phone?: string;
  };
}

export default function DealershipPage() {
  const { id } = useParams();
  const [, navigate] = useLocation();
  const { t } = useTranslation();

  // Mock dealership data - in real app this would come from API
  const dealershipData: AgencyData = {
    id: id || "agency-1",
    name: "Auto Premium Costa Rica",
    logoUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    address: "Avenida Central 123, San José",
    provincia: "San José",
    canton: "San José",
    contactEmail: "ventas@autopremium.cr",
    contactPhone: "+506 2222-3333",
    whatsapp: "+506 8888-9999",
    website: "www.autopremium.cr",
    description: "Concesionario especializado en vehículos premium con más de 15 años de experiencia en Costa Rica. Ofrecemos las mejores marcas con garantía y financiamiento disponible.",
    isTrialActive: false,
    trialEndsAt: "",
    user: {
      id: "seller-123",
      email: "carlos.mendez@autopremium.cr",
      role: "agency",
      firstName: "Carlos",
      lastName: "Méndez",
      phone: "+506 8888-9999"
    }
  };

  // Mock cars data for this dealership
  const { data: cars, isLoading } = useQuery({
    queryKey: ["/api/cars", "dealership", id],
    queryFn: async () => {
      // Mock data - in real app this would filter by dealership ID
      const mockCars: Car[] = [
        {
          id: "1",
          title: "2022 BMW X2 M35i - Like New",
          make: "BMW",
          model: "X2 M35i",
          year: 2022,
          price: "45000",
          mileage: 22500,
          transmission: "Automatic",
          imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          description: "Excellent condition BMW X2 M35i with all premium features.",
          features: ["AWD", "Premium Audio", "Navigation", "Leather Seats"],
          status: "available",
          userId: dealershipData.user.id,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: "2",
          title: "2023 Mercedes-Benz GLA 250 - Certified",
          make: "Mercedes-Benz",
          model: "GLA 250",
          year: 2023,
          price: "52000",
          mileage: 15000,
          transmission: "Automatic",
          imageUrl: "https://images.unsplash.com/photo-1549924231-f129b911e442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          description: "Certified pre-owned Mercedes-Benz GLA with full warranty.",
          features: ["Certified", "Premium Audio", "Navigation", "Sunroof"],
          status: "available",
          userId: dealershipData.user.id,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: "3",
          title: "2021 Audi Q3 Quattro - Premium Package",
          make: "Audi",
          model: "Q3",
          year: 2021,
          price: "38000",
          mileage: 35000,
          transmission: "Automatic",
          imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          description: "Audi Q3 with premium package and quattro all-wheel drive.",
          features: ["AWD", "Premium Audio", "Leather Seats", "Sunroof"],
          status: "available",
          userId: dealershipData.user.id,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];
      return mockCars;
    }
  });

  const getLocationForMaps = () => {
    const address = dealershipData.address || `${dealershipData.canton}, ${dealershipData.provincia}`;
    return encodeURIComponent(`${address}, Costa Rica`);
  };

  const openWaze = () => {
    const location = getLocationForMaps();
    window.open(`https://waze.com/ul?q=${location}`, '_blank');
  };

  const openGoogleMaps = () => {
    const location = getLocationForMaps();
    window.open(`https://maps.google.com/maps?q=${location}`, '_blank');
  };

  const handleContactWhatsApp = () => {
    if (dealershipData.whatsapp) {
      const phone = dealershipData.whatsapp.replace(/\D/g, '');
      const message = encodeURIComponent(`Hola, estoy interesado en sus vehículos en CarMarket.`);
      window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    }
  };

  const handleContactEmail = () => {
    const subject = encodeURIComponent(`Consulta sobre vehículos - ${dealershipData.name}`);
    const body = encodeURIComponent(`Hola, estoy interesado en conocer más sobre sus vehículos disponibles.`);
    window.open(`mailto:${dealershipData.contactEmail}?subject=${subject}&body=${body}`);
  };

  const handleContactPhone = () => {
    window.open(`tel:${dealershipData.contactPhone}`);
  };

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
          Volver a Inicio
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Dealership Information */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Main Info Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building className="mr-2 h-5 w-5 text-[#FF6107]" />
                    Información de la Agencia
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Agency Logo and Name */}
                  <div className="text-center">
                    {dealershipData.logoUrl && (
                      <img
                        src={dealershipData.logoUrl}
                        alt={dealershipData.name}
                        className="w-20 h-20 rounded-full mx-auto mb-3 object-cover border-2 border-gray-200"
                      />
                    )}
                    <h1 className="text-xl font-bold text-gray-900">
                      {dealershipData.name}
                    </h1>
                    <Badge variant="default" className="mt-2 bg-[#FF6107]">
                      Agencia Certificada
                    </Badge>
                  </div>

                  <Separator />

                  {/* Contact Information */}
                  <div className="space-y-3">
                    {dealershipData.contactPhone && (
                      <div className="flex items-center text-sm">
                        <Phone className="mr-2 h-4 w-4 text-[#FF6107]" />
                        <span>{dealershipData.contactPhone}</span>
                      </div>
                    )}
                    
                    {dealershipData.whatsapp && (
                      <div className="flex items-center text-sm">
                        <MessageCircle className="mr-2 h-4 w-4 text-green-600" />
                        <span>{dealershipData.whatsapp}</span>
                      </div>
                    )}

                    {dealershipData.contactEmail && (
                      <div className="flex items-center text-sm">
                        <Mail className="mr-2 h-4 w-4 text-[#FF6107]" />
                        <span className="truncate">{dealershipData.contactEmail}</span>
                      </div>
                    )}

                    {dealershipData.website && (
                      <div className="flex items-center text-sm">
                        <Globe className="mr-2 h-4 w-4 text-[#FF6107]" />
                        <a 
                          href={`https://${dealershipData.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline truncate"
                        >
                          {dealershipData.website}
                        </a>
                      </div>
                    )}

                    {(dealershipData.address || (dealershipData.provincia && dealershipData.canton)) && (
                      <div className="flex items-center text-sm">
                        <MapPin className="mr-2 h-4 w-4 text-[#FF6107]" />
                        <span>
                          {dealershipData.address || 
                           `${dealershipData.canton}, ${dealershipData.provincia}`}
                        </span>
                      </div>
                    )}
                  </div>

                  {dealershipData.description && (
                    <>
                      <Separator />
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Acerca de Nosotros</h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {dealershipData.description}
                        </p>
                      </div>
                    </>
                  )}

                  <Separator />

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Button 
                      className="w-full bg-[#FF6107] hover:bg-[#E55A06] text-white"
                      onClick={handleContactPhone}
                    >
                      <Phone className="mr-2 h-4 w-4" />
                      Llamar Ahora
                    </Button>
                    
                    {dealershipData.whatsapp && (
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={handleContactWhatsApp}
                      >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        WhatsApp
                      </Button>
                    )}

                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={handleContactEmail}
                    >
                      <Mail className="mr-2 h-4 w-4" />
                      Enviar Email
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Location Links */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Navigation className="mr-2 h-5 w-5 text-[#FF6107]" />
                    Ubicación
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={openWaze}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Abrir en Waze
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={openGoogleMaps}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Abrir en Google Maps
                  </Button>
                </CardContent>
              </Card>

              {/* Statistics */}
              <Card>
                <CardHeader>
                  <CardTitle>Estadísticas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-[#FF6107]">
                        {cars?.length || 0}
                      </div>
                      <div className="text-sm text-gray-600">Vehículos</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#0047FF]">15+</div>
                      <div className="text-sm text-gray-600">Años Experiencia</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Vehicle Listings */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Vehículos Disponibles
              </h2>
              <p className="text-gray-600">
                Explora todos los vehículos disponibles en {dealershipData.name}
              </p>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 h-48 rounded-xl mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : cars && cars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            ) : (
              <Card className="text-center py-12">
                <CardContent>
                  <div className="text-gray-400 mb-4">
                    <Building className="h-16 w-16 mx-auto" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No hay vehículos disponibles
                  </h3>
                  <p className="text-gray-600">
                    Esta agencia no tiene vehículos listados en este momento.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}