import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/contexts/AuthContext';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from 'react-i18next';
import masautosLogo from '../assets/masautos-logo.png';
import OnboardingRoleSelection from '@/components/onboarding/OnboardingRoleSelection';
import OnboardingProfileForm from '@/components/onboarding/OnboardingProfileForm';
import OnboardingConfirmation from '@/components/onboarding/OnboardingConfirmation';

export type OnboardingStep = 'role' | 'profile' | 'confirmation';
export type UserRole = 'individual' | 'agency';

export default function Onboarding() {
  const [, navigate] = useLocation();
  const { user, loading } = useAuth();
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('role');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      navigate('/signup');
    }
  }, [user, loading, navigate]);

  // Check if user already has a profile
  useEffect(() => {
    if (user && user.role) {
      // User already completed onboarding, redirect to dashboard
      navigate('/dashboard');
    }
  }, [user, navigate]);

  // Handle auth state changes and potential redirects from email confirmation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.includes('access_token') || hash.includes('type=signup')) {
        // User came from email confirmation, clean up the URL
        window.history.replaceState({}, document.title, '/onboarding');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <img src={masautosLogo} alt="MasAutos" className="h-12 w-auto mx-auto mb-4" />
          <p className="text-gray-600">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  const getStepNumber = (step: OnboardingStep): number => {
    switch (step) {
      case 'role': return 1;
      case 'profile': return 2;
      case 'confirmation': return 3;
      default: return 1;
    }
  };

  const getProgressValue = (): number => {
    const step = getStepNumber(currentStep);
    return (step / 3) * 100;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <img src={masautosLogo} alt="MasAutos" className="h-12 w-auto mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('onboarding.welcome')}</h1>
          <p className="text-gray-600">{t('onboarding.setupAccount')}</p>
        </div>

        {/* Progress */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-center mb-2">
              <CardTitle className="text-lg">{t('onboarding.step')} {getStepNumber(currentStep)} {t('onboarding.of')} 3</CardTitle>
              <span className="text-sm text-gray-500">{Math.round(getProgressValue())}% {t('onboarding.complete')}</span>
            </div>
            <Progress value={getProgressValue()} className="w-full" />
          </CardHeader>
        </Card>

        {/* Step Content */}
        {currentStep === 'role' && (
          <OnboardingRoleSelection
            selectedRole={selectedRole}
            onRoleSelect={(role) => {
              setSelectedRole(role);
              setCurrentStep('profile');
            }}
          />
        )}

        {currentStep === 'profile' && selectedRole && (
          <OnboardingProfileForm
            role={selectedRole}
            onComplete={() => setCurrentStep('confirmation')}
            onBack={() => setCurrentStep('role')}
          />
        )}

        {currentStep === 'confirmation' && (
          <OnboardingConfirmation
            role={selectedRole}
            onComplete={() => {
              // Force a full page reload to ensure fresh user data
              window.location.href = '/dashboard';
            }}
          />
        )}
      </div>
    </div>
  );
}