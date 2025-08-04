import { useState, useEffect } from "react";
import WelcomePage from "./WelcomePage";
import { useAuth } from "@/contexts/AuthContext";

export default function WelcomePageManager() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [returnUrl, setReturnUrl] = useState<string>('');
  const { user } = useAuth();

  useEffect(() => {
    // Check if we should show welcome page after user completes onboarding
    if (user && user.role) { // User has completed onboarding (has a role)
      const shouldShowWelcome = sessionStorage.getItem('showWelcomeAfterOnboarding');
      const storedReturnUrl = sessionStorage.getItem('returnUrlAfterOnboarding');
      
      if (shouldShowWelcome === 'true') {
        setReturnUrl(storedReturnUrl || '');
        setShowWelcome(true);
        
        // Clean up sessionStorage
        sessionStorage.removeItem('showWelcomeAfterOnboarding');
        sessionStorage.removeItem('returnUrlAfterOnboarding');
      }
    }
  }, [user]);

  const handleClose = () => {
    setShowWelcome(false);
    setReturnUrl('');
  };

  return (
    <WelcomePage 
      isOpen={showWelcome}
      onClose={handleClose}
      returnUrl={returnUrl}
    />
  );
}