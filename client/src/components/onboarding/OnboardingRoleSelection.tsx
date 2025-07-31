import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Building } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { UserRole } from "@/pages/onboarding";

interface OnboardingRoleSelectionProps {
  selectedRole: UserRole | null;
  onRoleSelect: (role: UserRole) => void;
}

export default function OnboardingRoleSelection({ selectedRole, onRoleSelect }: OnboardingRoleSelectionProps) {
  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('onboarding.chooseAccountType')}</CardTitle>
        <p className="text-gray-600">{t('onboarding.accountTypeDesc')}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Individual Seller */}
          <div
            className={`border-2 rounded-lg p-6 cursor-pointer transition-all hover:shadow-md ${
              selectedRole === 'individual' 
                ? 'border-orange-primary bg-orange-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onRoleSelect('individual')}
          >
            <div className="text-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                selectedRole === 'individual' ? 'bg-orange-primary text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                <User className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{t('onboarding.individualSeller')}</h3>
              <p className="text-sm text-gray-600 mb-4">{t('onboarding.individualSellerDesc')}</p>
              <ul className="text-xs text-gray-500 space-y-1">
                <li>• {t('onboarding.individualFeature1')}</li>
                <li>• {t('onboarding.individualFeature2')}</li>
                <li>• {t('onboarding.individualFeature3')}</li>
              </ul>
            </div>
          </div>

          {/* Car Agency */}
          <div
            className={`border-2 rounded-lg p-6 cursor-pointer transition-all hover:shadow-md ${
              selectedRole === 'agency' 
                ? 'border-orange-primary bg-orange-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onRoleSelect('agency')}
          >
            <div className="text-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                selectedRole === 'agency' ? 'bg-orange-primary text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                <Building className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{t('onboarding.carAgency')}</h3>
              <p className="text-sm text-gray-600 mb-4">{t('onboarding.carAgencyDesc')}</p>
              <ul className="text-xs text-gray-500 space-y-1">
                <li>• {t('onboarding.agencyFeature1')}</li>
                <li>• {t('onboarding.agencyFeature2')}</li>
                <li>• {t('onboarding.agencyFeature3')}</li>
              </ul>
            </div>
          </div>
        </div>

        {selectedRole && (
          <div className="flex justify-center mt-6">
            <Button
              onClick={() => onRoleSelect(selectedRole)}
              className="bg-orange-primary text-white hover:bg-orange-600 px-8"
            >
              {t('onboarding.continue')}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}