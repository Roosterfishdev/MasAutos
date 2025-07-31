import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Plus, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { UserRole } from "@/pages/onboarding";

interface OnboardingConfirmationProps {
  role: UserRole | null;
  onComplete: () => void;
}

export default function OnboardingConfirmation({ role, onComplete }: OnboardingConfirmationProps) {
  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
        <CardTitle className="text-2xl text-green-600">{t('onboarding.welcomeComplete')}</CardTitle>
        <p className="text-gray-600 mt-2">{t('onboarding.profileReady')}</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Success Message */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="font-semibold text-green-800 mb-2">
            {t('onboarding.accountSetup')}
          </h3>
          <p className="text-green-700 text-sm">
            {role === 'individual' 
              ? t('onboarding.individualSetupComplete')
              : t('onboarding.agencySetupComplete')
            }
          </p>
        </div>

        {/* Next Steps */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">{t('onboarding.nextSteps')}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Create First Listing */}
            <div className="border rounded-lg p-4 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Plus className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="font-medium mb-2">{t('onboarding.createFirstListing')}</h4>
              <p className="text-sm text-gray-600">{t('onboarding.createFirstListingDesc')}</p>
            </div>

            {/* Explore Listings */}
            <div className="border rounded-lg p-4 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-medium mb-2">{t('onboarding.exploreListings')}</h4>
              <p className="text-sm text-gray-600">{t('onboarding.exploreListingsDesc')}</p>
            </div>
          </div>
        </div>

        {/* Features Available */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-semibold mb-3">{t('onboarding.availableFeatures')}</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              {t('onboarding.feature1')}
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              {t('onboarding.feature2')}
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              {t('onboarding.feature3')}
            </li>
            {role === 'agency' && (
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                {t('onboarding.agencyFeature4')}
              </li>
            )}
          </ul>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center pt-4">
          <Button
            onClick={onComplete}
            className="bg-orange-primary text-white hover:bg-orange-600 px-8 py-3 text-lg"
          >
            {t('onboarding.goToDashboard')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}