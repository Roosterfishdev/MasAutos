import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { User, Car, Building, Calendar, Phone, Mail, Globe, MapPin, MessageCircle, Plus, BarChart3 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import { useTranslation } from "react-i18next";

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

export default function Dashboard() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [, navigate] = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
      return;
    }
    
    try {
      const parsed = JSON.parse(storedUser);
      setUserData(parsed);
    } catch (error) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!userData) {
    return <div>Loading...</div>;
  }

  const { user, agency } = userData;
  const isAgency = user.role === "agency";

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {t('dashboard.welcome')}, {user.firstName}!
            </h1>
            <p className="text-gray-600 mt-2">
              {isAgency ? "Manage your agency and inventory" : "Manage your car listings"}
            </p>
          </div>
          <Button
            onClick={() => navigate("/add-car")}
            className="bg-[#FF6107] hover:bg-[#E55A06] text-white"
          >
            <Plus className="mr-2 h-4 w-4" />
{t('dashboard.addNewListing')}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  {isAgency ? <Building className="mr-2 h-5 w-5" /> : <User className="mr-2 h-5 w-5" />}
                  {isAgency ? "Agency Profile" : "Your Profile"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium text-gray-900">
                    {user.firstName} {user.lastName}
                  </p>
                  <div className="flex items-center text-sm text-gray-600 mt-1">
                    <Mail className="mr-1 h-4 w-4" />
                    {user.email}
                  </div>
                  {user.phone && (
                    <div className="flex items-center text-sm text-gray-600 mt-1">
                      <Phone className="mr-1 h-4 w-4" />
                      {user.phone}
                    </div>
                  )}
                </div>
                
                <div className="flex items-center">
                  <Badge variant={isAgency ? "default" : "secondary"}>
                    {isAgency ? "Agency" : "Individual Seller"}
                  </Badge>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </CardContent>
            </Card>

            {/* Agency Details Card */}
            {isAgency && agency && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{agency.name}</span>
                    {agency.isTrialActive && (
                      <Badge variant="outline" className="text-blue-primary">
                        Free Trial
                      </Badge>
                    )}
                  </CardTitle>
                  {agency.description && (
                    <CardDescription>{agency.description}</CardDescription>
                  )}
                </CardHeader>
                <CardContent className="space-y-3">
                  {agency.isTrialActive && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-center text-sm text-blue-700">
                        <Calendar className="mr-1 h-4 w-4" />
                        Trial ends: {new Date(agency.trialEndsAt).toLocaleDateString()}
                      </div>
                      <p className="text-xs text-blue-600 mt-1">
                        $10/month billing starts after trial
                      </p>
                    </div>
                  )}

                  {agency.address && (
                    <div className="flex items-start text-sm text-gray-600">
                      <MapPin className="mr-1 h-4 w-4 mt-0.5 flex-shrink-0" />
                      <div>
                        {agency.address}<br />
                        {agency.provincia && agency.canton && 
                          `${agency.canton}, ${agency.provincia}`
                        }
                      </div>
                    </div>
                  )}

                  {agency.contactEmail && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="mr-1 h-4 w-4" />
                      {agency.contactEmail}
                    </div>
                  )}

                  {agency.contactPhone && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="mr-1 h-4 w-4" />
                      {agency.contactPhone}
                    </div>
                  )}

                  {agency.whatsapp && (
                    <div className="flex items-center text-sm text-gray-600">
                      <MessageCircle className="mr-1 h-4 w-4" />
                      <a 
                        href={`https://wa.me/506${agency.whatsapp.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:underline"
                      >
                        {agency.whatsapp} (WhatsApp)
                      </a>
                    </div>
                  )}

                  {agency.website && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Globe className="mr-1 h-4 w-4" />
                      <a 
                        href={agency.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-primary hover:underline"
                      >
                        {agency.website}
                      </a>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Dashboard Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Car className="h-8 w-8 text-orange-primary" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Active Listings</p>
                      <p className="text-2xl font-bold text-gray-900">0</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <User className="h-8 w-8 text-blue-primary" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Inquiries</p>
                      <p className="text-2xl font-bold text-gray-900">0</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Calendar className="h-8 w-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">This Month</p>
                      <p className="text-2xl font-bold text-gray-900">0</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>{t('dashboard.quickActions')}</CardTitle>
                <CardDescription>
                  {t('dashboard.quickActionsDesc')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button 
                    className="bg-orange-primary text-white hover:bg-orange-600"
                    onClick={() => navigate("/add-car")}
                  >
                    <Car className="mr-2 h-4 w-4" />
                    {t('dashboard.addNewListing')}
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => navigate("/profile/edit")}
                  >
                    <User className="mr-2 h-4 w-4" />
                    {t('dashboard.editProfile')}
                  </Button>
                  {isAgency && (
                    <>
                      <Button 
                        variant="outline"
                        onClick={() => navigate("/manage-inventory")}
                      >
                        <Building className="mr-2 h-4 w-4" />
                        {t('dashboard.manageInventory')}
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => navigate("/analytics")}
                      >
                        <BarChart3 className="mr-2 h-4 w-4" />
                        {t('dashboard.viewAnalytics')}
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <Car className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                  <p>No recent activity</p>
                  <p className="text-sm">Your listings and inquiries will appear here</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}