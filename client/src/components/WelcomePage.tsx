import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { CheckCircle } from "lucide-react";

interface WelcomePageProps {
  isOpen: boolean;
  onClose: () => void;
  returnUrl?: string;
}

export default function WelcomePage({ isOpen, onClose, returnUrl }: WelcomePageProps) {
  const { t } = useTranslation();

  const handleKeepBrowsing = () => {
    onClose();
    // Navigate back to the original page if returnUrl is provided
    if (returnUrl && returnUrl !== window.location.pathname) {
      window.location.href = returnUrl;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 text-center">
        <div className="mb-6">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {t('welcome.title')}
          </h2>
          <p className="text-gray-600">
            {t('welcome.message')}
          </p>
        </div>

        <div className="space-y-3">
          <Button
            onClick={handleKeepBrowsing}
            className="w-full bg-[#FF6107] hover:bg-[#e55506]"
          >
            {t('welcome.keepBrowsing')}
          </Button>
          
          <Button
            onClick={() => window.location.href = '/dashboard'}
            variant="outline"
            className="w-full"
          >
            {t('welcome.goToDashboard')}
          </Button>
        </div>
      </div>
    </div>
  );
}