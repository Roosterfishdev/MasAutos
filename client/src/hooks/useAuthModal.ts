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
    // Stay on current page - don't navigate anywhere
    // The user should remain on the same page they were browsing
  };

  return {
    isOpen,
    openModal,
    closeModal,
    handleAuthSuccess,
    returnUrl
  };
}