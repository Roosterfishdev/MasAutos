import { useState } from "react";
import { useLocation } from "wouter";
import { BarChart3, TrendingUp, Eye, MessageCircle, ArrowLeft, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import Header from "@/components/Header";
import { useTranslation } from "react-i18next";

export default function Analytics() {
  const { user: authUser, loading } = useAuth();
  const [, navigate] = useLocation();
  const { t } = useTranslation();

  // Mock analytics data - in real app, this would come from API
  const analyticsData = {
    totalViews: 1247,
    totalInquiries: 23,
    activeListings: 5,
    averageViewsPerListing: 249,
    conversionRate: 1.8,
    topPerformingListing: "2020 Toyota Corolla",
    recentActivity: [
      { type: 'view', listing: '2020 Toyota Corolla', time: '2 minutes ago' },
      { type: 'inquiry', listing: '2019 Honda Civic', time: '1 hour ago' },
      { type: 'view', listing: '2021 Nissan Sentra', time: '3 hours ago' },
      { type: 'view', listing: '2020 Toyota Corolla', time: '5 hours ago' },
    ]
  };

  if (loading) {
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
        <div className="mb-8 flex items-center">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/dashboard")}
            className="mr-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600 mt-2">
              Track the performance of your car listings
            </p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Eye className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Views</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.totalViews.toLocaleString()}</p>
                  <p className="text-sm text-green-600 flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +12% this month
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <MessageCircle className="h-8 w-8 text-orange-primary" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Inquiries</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.totalInquiries}</p>
                  <p className="text-sm text-green-600 flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +5% this month
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg. Views per Listing</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.averageViewsPerListing}</p>
                  <p className="text-sm text-blue-600 flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Above average
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.conversionRate}%</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Inquiries / Views
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Performing Listing */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="mr-2 h-5 w-5" />
                Top Performing Listing
              </CardTitle>
              <CardDescription>
                Your most viewed listing this month
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {analyticsData.topPerformingListing}
                  </h3>
                  <div className="flex items-center space-x-4 mt-2">
                    <Badge variant="secondary">
                      <Eye className="mr-1 h-3 w-3" />
                      456 views
                    </Badge>
                    <Badge variant="secondary">
                      <MessageCircle className="mr-1 h-3 w-3" />
                      8 inquiries
                    </Badge>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">This Month</p>
                      <p className="font-semibold">456 views</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Last Month</p>
                      <p className="font-semibold">312 views</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="mr-2 h-5 w-5" />
                Recent Activity
              </CardTitle>
              <CardDescription>
                Latest views and inquiries on your listings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === 'inquiry' ? 'bg-orange-primary' : 'bg-blue-600'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">
                        {activity.type === 'inquiry' ? 'New inquiry' : 'Page view'} on{' '}
                        <span className="font-medium">{activity.listing}</span>
                      </p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Tips */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Performance Tips</CardTitle>
            <CardDescription>
              Suggestions to improve your listing performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900">Improve Your Listings</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Add high-quality photos from multiple angles</li>
                  <li>• Include detailed vehicle history and maintenance records</li>
                  <li>• Update your pricing based on market trends</li>
                  <li>• Respond quickly to inquiries (within 2 hours)</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900">Boost Visibility</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Share your listings on social media</li>
                  <li>• Consider featuring your top listings</li>
                  <li>• Keep your contact information up to date</li>
                  <li>• Refresh your listings weekly</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}