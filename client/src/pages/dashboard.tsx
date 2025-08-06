import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { User, Car, Building, Calendar, Phone, Mail, Globe, MapPin, MessageCircle, Plus, BarChart3, Edit, FileText, Eye } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import Header from '@/components/Header';
import { useTranslation } from 'react-i18next';



export default function Dashboard() {
  const { user: authUser, loading, signOut } = useAuth();
  const [, navigate] = useLocation();
  const { t } = useTranslation();

  const [showDrafts, setShowDrafts] = useState(false);

  // Fetch user's cars count
  const { data: userCars = [] } = useQuery({
    queryKey: ['/api/cars', authUser?.id],
    queryFn: () => fetch(`/api/cars?userId=${authUser?.id}`).then(res => res.json()),
    enabled: !!authUser,
  });

  // Fetch user's draft cars
  const { data: draftCars = [] } = useQuery({
    queryKey: ['/api/cars/drafts', authUser?.id],
    queryFn: () => fetch(`/api/cars?userId=${authUser?.id}&status=draft`).then(res => res.json()),
    enabled: !!authUser,
  });

  // Filter published cars
  const publishedCars = userCars.filter((car: any) => car.status === 'available');
  const totalCars = publishedCars.length;

  useEffect(() => {
    if (!loading && !authUser) {
      navigate('/login');
    }
  }, [authUser, loading, navigate]);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (loading) {
    return <div>{t('common.loading')}</div>;
  }

  if (!authUser) {
    return null;
  }

  const user = authUser;
  const agency = authUser.agency;
  const isAgency = user.role === 'agency';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {t('dashboard.welcome')}, {user.firstName || user.email?.split('@')[0]}!
            </h1>
            <p className="text-gray-600 mt-2">
              {isAgency ? t('dashboard.manageAgencyDesc') : t('dashboard.manageListingsDesc')}
            </p>
          </div>
          <Button
            onClick={() => navigate('/add-car')}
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
                  {isAgency ? t('dashboard.agencyProfile') : t('dashboard.yourProfile')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium text-gray-900">
                    {user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.email?.split('@')[0]}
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
                  <Badge variant={isAgency ? 'default' : 'secondary'}>
                    {isAgency ? t('auth.agency') : t('auth.individual')}
                  </Badge>
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleLogout}
                >
                  {t('nav.logout')}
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
                        {t('agency.freeTrial')}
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
                        {t('agency.trialEnds')}: {new Date(agency.trialEndsAt).toLocaleDateString()}
                      </div>
                      <p className="text-xs text-blue-600 mt-1">
                        {t('agency.billingAfterTrial')}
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
                      <p className="text-sm font-medium text-gray-600">{t('dashboard.activeCars')}</p>
                      <p className="text-2xl font-bold text-gray-900">{totalCars}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <User className="h-8 w-8 text-blue-primary" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">{t('dashboard.inquiries')}</p>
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
                      <p className="text-sm font-medium text-gray-600">{t('dashboard.thisMonth')}</p>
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
                    onClick={() => navigate('/add-car')}
                  >
                    <Car className="mr-2 h-4 w-4" />
                    {t('dashboard.addNewListing')}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowDrafts(!showDrafts)}
                    className={`relative ${draftCars.length > 0 ? 'border-orange-300 text-orange-700' : ''}`}
                  >
                    <FileText className="mr-2 h-4 w-4" />
                    Borradores {draftCars.length > 0 && (
                      <Badge className="ml-2 bg-orange-100 text-orange-800 text-xs">
                        {draftCars.length}
                      </Badge>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => navigate('/profile/edit')}
                  >
                    <User className="mr-2 h-4 w-4" />
                    {t('dashboard.editProfile')}
                  </Button>
                  {isAgency && (
                    <>
                      <Button
                        variant="outline"
                        onClick={() => navigate('/manage-inventory')}
                      >
                        <Building className="mr-2 h-4 w-4" />
                        {t('dashboard.manageInventory')}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => navigate('/analytics')}
                      >
                        <BarChart3 className="mr-2 h-4 w-4" />
                        {t('dashboard.viewAnalytics')}
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Draft Listings Section */}
            {showDrafts && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <FileText className="mr-2 h-5 w-5" />
                      Borradores guardados
                      {draftCars.length > 0 && (
                        <Badge className="ml-2" variant="secondary">
                          {draftCars.length}
                        </Badge>
                      )}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowDrafts(false)}
                    >
                      Ocultar
                    </Button>
                  </CardTitle>
                  <CardDescription>
                    Continúa trabajando en tus listados guardados como borradores
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {draftCars.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <FileText className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                      <p>No tienes borradores guardados</p>
                      <p className="text-sm">Los borradores aparecerán aquí cuando guardes un listado sin publicar</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {draftCars.map((car: any) => (
                        <div
                          key={car.id}
                          className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">
                                {car.year || 'N/A'} {car.make || 'Marca'} {car.model || 'Modelo'}
                              </h4>
                              <p className="text-sm text-gray-600">
                                {car.price ? `${car.currency === 'USD' ? '$' : '₡'}${car.price.toLocaleString()}` : 'Sin precio'}
                                {car.mileage && ` • ${car.mileage.toLocaleString()} km`}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                Guardado como borrador
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => navigate(`/car/${car.id}`)}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                Ver
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => navigate(`/edit-car/${car.id}`)}
                                className="text-orange-600 border-orange-300 hover:bg-orange-50"
                              >
                                <Edit className="w-4 h-4 mr-1" />
                                Continuar
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>{t('dashboard.recentActivity')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <Car className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                  <p>{t('dashboard.noRecentActivity')}</p>
                  <p className="text-sm">{t('dashboard.activityDescription')}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}