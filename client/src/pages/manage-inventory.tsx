import { useState } from "react";
import { useLocation } from "wouter";
import { Car, Plus, Edit, Trash2, ArrowLeft, Eye } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import { useTranslation } from "react-i18next";

// Use the Car type from the database schema
interface Car {
  id: string;
  user_id: string;
  title: string;
  make: string;
  model: string;
  year: number;
  mileage: number;
  condition: string;
  price: string; // Decimal stored as string
  currency: string;
  description?: string;
  type: string;
  acceptsTrade: boolean;
  fuelType: string;
  images: string[];
  videos: string[];
  features: string[];
  status: string; // available, sold, pending
  createdAt: string;
}

export default function ManageInventory() {
  const { user: authUser, loading } = useAuth();
  const [, navigate] = useLocation();
  const { t } = useTranslation();

  // Fetch user's cars
  const { data: userCars = [], isLoading, error } = useQuery<Car[]>({
    queryKey: ['/api/cars', authUser?.id],
    queryFn: () => fetch(`/api/cars?userId=${authUser?.id}`).then(res => res.json()),
    enabled: !!authUser,
  });

  const handleEditCar = (carId: string) => {
    navigate(`/edit-car/${carId}`);
  };

  const handleDeleteCar = async (carId: string) => {
    if (confirm("Are you sure you want to delete this listing?")) {
      // TODO: Implement delete functionality
      console.log("Delete car:", carId);
    }
  };

  const handleViewCar = (carId: string) => {
    navigate(`/car/${carId}`);
  };

  if (loading || isLoading) {
    return <div>Loading...</div>;
  }

  if (!authUser) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center">
            <Button 
              variant="ghost" 
              onClick={() => navigate("/dashboard")}
              className="mr-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Manage Inventory</h1>
              <p className="text-gray-600 mt-2">
                Manage your car listings and track their performance
              </p>
            </div>
          </div>
          <Button 
            onClick={() => navigate("/add-car")}
            className="bg-orange-primary text-white hover:bg-orange-600"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add New Listing
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Car className="h-8 w-8 text-orange-primary" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Listings</p>
                  <p className="text-2xl font-bold text-gray-900">{userCars.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Car className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Available</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {userCars.filter(car => car.status === 'available').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Car className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {userCars.filter(car => car.status === 'pending').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Car className="h-8 w-8 text-gray-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Sold</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {userCars.filter(car => car.status === 'sold').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Car Listings */}
        <Card>
          <CardHeader>
            <CardTitle>Your Car Listings</CardTitle>
            <CardDescription>
              Manage all your car listings from one place
            </CardDescription>
          </CardHeader>
          <CardContent>
            {userCars.length === 0 ? (
              <div className="text-center py-12">
                <Car className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-4 text-lg font-medium text-gray-900">No listings yet</h3>
                <p className="mt-2 text-gray-600">
                  Get started by adding your first car listing
                </p>
                <Button 
                  onClick={() => navigate("/add-car")}
                  className="mt-4 bg-orange-primary text-white hover:bg-orange-600"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Listing
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {userCars.map((car) => (
                  <div 
                    key={car.id} 
                    className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                          {car.images && car.images.length > 0 ? (
                            <img 
                              src={car.images[0]} 
                              alt={`${car.make} ${car.model}`}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <Car className="h-8 w-8 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {car.year} {car.make} {car.model}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {car.mileage.toLocaleString()} km • {car.fuelType}
                          </p>
                          <p className="text-lg font-bold text-orange-primary">
                            {car.currency === 'USD' ? '$' : '₡'}{Number(car.price).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Badge 
                          variant={car.status === 'available' ? 'default' : 
                                  car.status === 'pending' ? 'secondary' : 'outline'}
                          className={
                            car.status === 'available' ? 'bg-green-100 text-green-800' :
                            car.status === 'pending' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }
                        >
                          {car.status.charAt(0).toUpperCase() + car.status.slice(1)}
                        </Badge>
                        
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewCar(car.id)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditCar(car.id)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteCar(car.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}