import { useState } from 'react';
import { useLocation } from 'wouter';

export function useAuthModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();
  const [returnUrl, setReturnUrl] = useState<string>('');

  const openModal = (currentUrl?: string) => {
    if (currentUrl) {
      setReturnUrl(currentUrl);
    }
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setReturnUrl('');
  };

  const handleAuthSuccess = () => {
    closeModal();
    // If there's a return URL, navigate back to it
    if (returnUrl) {
      setLocation(returnUrl);
    }
    // Otherwise, stay on current page
  };

  return {
    isOpen,
    openModal,
    closeModal,
    handleAuthSuccess,
    returnUrl
  };
}