import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { 
  ArrowLeft, 
  TrendingUp, 
  Eye, 
  MessageCircle, 
  DollarSign,
  Car as CarIcon,
  Calendar,
  Users,
  BarChart3,
  Activity
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import { type Car } from "@shared/schema";

interface AnalyticsData {
  totalViews: number;
  totalInquiries: number;
  averagePrice: number;
  totalRevenue: number;
  viewsThisMonth: number;
  inquiriesThisMonth: number;
  conversionRate: number;
  topPerformingCars: Array<{
    car: Car;
    views: number;
    inquiries: number;
  }>;
  monthlyData: Array<{
    month: string;
    views: number;
    inquiries: number;
    sales: number;
  }>;
}

export default function Analytics() {
  const [, navigate] = useLocation();
  const { t } = useTranslation();
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d" | "1y">("30d");

  // Mock analytics data - in real app this would come from API
  const analyticsData: AnalyticsData = {
    totalViews: 2847,
    totalInquiries: 156,
    averagePrice: 28500,
    totalRevenue: 127000,
    viewsThisMonth: 892,
    inquiriesThisMonth: 47,
    conversionRate: 5.5,
    topPerformingCars: [
      {
        car: {
          id: "1",
          title: "2022 BMW X2 M35i",
          make: "BMW",
          model: "X2 M35i",
          year: 2022,
          price: "45000",
          mileage: 22500,
          transmission: "Automatic",
          imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
          description: "",
          features: [],
          status: "available",
          userId: "user1",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        views: 342,
        inquiries: 28
      },
      {
        car: {
          id: "2",
          title: "2023 Mercedes-Benz GLA 250",
          make: "Mercedes-Benz",
          model: "GLA 250",
          year: 2023,
          price: "52000",
          mileage: 15000,
          transmission: "Automatic",
          imageUrl: "https://images.unsplash.com/photo-1549924231-f129b911e442?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
          description: "",
          features: [],
          status: "available",
          userId: "user1",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        views: 287,
        inquiries: 19
      }
    ],
    monthlyData: [
      { month: "Ene", views: 421, inquiries: 23, sales: 2 },
      { month: "Feb", views: 532, inquiries: 31, sales: 3 },
      { month: "Mar", views: 678, inquiries: 45, sales: 4 },
      { month: "Abr", views: 543, inquiries: 38, sales: 3 },
      { month: "May", views: 721, inquiries: 52, sales: 5 },
      { month: "Jun", views: 892, inquiries: 47, sales: 4 }
    ]
  };

  const StatCard = ({ title, value, subtitle, icon: Icon, trend }: {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: any;
    trend?: { value: number; isPositive: boolean };
  }) => (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {subtitle && (
              <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
            )}
          </div>
          <div className="flex flex-col items-end">
            <Icon className="h-8 w-8 text-[#FF6107]" />
            {trend && (
              <div className={`flex items-center mt-2 text-xs ${
                trend.isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
                <TrendingUp className={`h-3 w-3 mr-1 ${
                  !trend.isPositive ? 'transform rotate-180' : ''
                }`} />
                {Math.abs(trend.value)}%
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/dashboard")}
            className="mb-4 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al Dashboard
          </Button>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Analíticas
              </h1>
              <p className="text-gray-600 mt-2">
                Monitorea el rendimiento de tus vehículos
              </p>
            </div>
            <div className="flex gap-2">
              {(["7d", "30d", "90d", "1y"] as const).map((range) => (
                <Button
                  key={range}
                  variant={timeRange === range ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeRange(range)}
                  className={timeRange === range ? "bg-[#FF6107] hover:bg-[#E55A06]" : ""}
                >
                  {range === "7d" ? "7 días" : 
                   range === "30d" ? "30 días" :
                   range === "90d" ? "90 días" : "1 año"}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="performance">Rendimiento</TabsTrigger>
            <TabsTrigger value="trends">Tendencias</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Visualizaciones Totales"
                value={analyticsData.totalViews.toLocaleString()}
                subtitle="Este mes: +15.2%"
                icon={Eye}
                trend={{ value: 15.2, isPositive: true }}
              />
              <StatCard
                title="Consultas Recibidas"
                value={analyticsData.totalInquiries}
                subtitle="Este mes: +8.1%"
                icon={MessageCircle}
                trend={{ value: 8.1, isPositive: true }}
              />
              <StatCard
                title="Precio Promedio"
                value={`$${analyticsData.averagePrice.toLocaleString()}`}
                subtitle="Comparado con el mercado"
                icon={DollarSign}
              />
              <StatCard
                title="Tasa de Conversión"
                value={`${analyticsData.conversionRate}%`}
                subtitle="Consultas a ventas"
                icon={TrendingUp}
                trend={{ value: 2.3, isPositive: true }}
              />
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Performing Cars */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="mr-2 h-5 w-5 text-[#FF6107]" />
                    Vehículos Más Populares
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData.topPerformingCars.map((item, index) => (
                      <div key={item.car.id} className="flex items-center space-x-4">
                        <span className="text-sm font-medium text-gray-500 w-6">
                          #{index + 1}
                        </span>
                        <img
                          src={item.car.imageUrl}
                          alt={item.car.title}
                          className="w-12 h-8 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {item.car.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            {item.views} vistas • {item.inquiries} consultas
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-[#FF6107]">
                            ${parseInt(item.car.price).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="mr-2 h-5 w-5 text-[#FF6107]" />
                    Actividad Reciente
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">Nueva consulta para BMW X2 M35i</p>
                        <p className="text-xs text-gray-500">Hace 2 horas</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">Mercedes-Benz GLA visto 15 veces</p>
                        <p className="text-xs text-gray-500">Hace 4 horas</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">Precio de Audi Q3 actualizado</p>
                        <p className="text-xs text-gray-500">Hace 1 día</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">3 nuevas consultas recibidas</p>
                        <p className="text-xs text-gray-500">Hace 2 días</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Rendimiento por Vehículo</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData.topPerformingCars.map((item) => (
                      <div key={item.car.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{item.car.title}</h4>
                          <span className="text-sm text-gray-500">
                            ${parseInt(item.car.price).toLocaleString()}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Visualizaciones:</span>
                            <span className="font-medium ml-2">{item.views}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Consultas:</span>
                            <span className="font-medium ml-2">{item.inquiries}</span>
                          </div>
                        </div>
                        <div className="mt-2">
                          <div className="bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-[#FF6107] h-2 rounded-full"
                              style={{ width: `${(item.inquiries / item.views) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-500 mt-1">
                            Tasa de conversión: {((item.inquiries / item.views) * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Comparación Mensual</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData.monthlyData.slice(-3).map((month) => (
                      <div key={month.month} className="border rounded-lg p-4">
                        <h4 className="font-medium mb-2">{month.month} 2024</h4>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div className="text-center">
                            <p className="text-gray-600">Vistas</p>
                            <p className="text-lg font-bold text-blue-600">{month.views}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-gray-600">Consultas</p>
                            <p className="text-lg font-bold text-green-600">{month.inquiries}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-gray-600">Ventas</p>
                            <p className="text-lg font-bold text-[#FF6107]">{month.sales}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tendencias de los Últimos 6 Meses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-6 gap-4">
                    {analyticsData.monthlyData.map((month) => (
                      <div key={month.month} className="text-center">
                        <div className="space-y-2">
                          <div className="text-xs text-gray-600">{month.month}</div>
                          <div className="bg-gray-100 rounded p-2">
                            <div className="text-sm font-medium text-blue-600">{month.views}</div>
                            <div className="text-xs text-gray-500">vistas</div>
                          </div>
                          <div className="bg-gray-100 rounded p-2">
                            <div className="text-sm font-medium text-green-600">{month.inquiries}</div>
                            <div className="text-xs text-gray-500">consultas</div>
                          </div>
                          <div className="bg-gray-100 rounded p-2">
                            <div className="text-sm font-medium text-[#FF6107]">{month.sales}</div>
                            <div className="text-xs text-gray-500">ventas</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}