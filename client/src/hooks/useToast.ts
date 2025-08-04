import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';

export const useToast = () => {
  const { t } = useTranslation();

  return {
    success: (message: string) => {
      toast.success(t(message));
    },
    error: (message: string) => {
      toast.error(t(message));
    },
    loading: (message: string) => {
      return toast.loading(t(message));
    },
    dismiss: (toastId?: string) => {
      if (toastId) {
        toast.dismiss(toastId);
      } else {
        toast.dismiss();
      }
    },
    // Direct access to raw toast functions for non-translated messages
    raw: {
      success: (message: string) => toast.success(message),
      error: (message: string) => toast.error(message),
      loading: (message: string) => toast.loading(message),
    }
  };
};

// Export direct toast functions for cases where useTranslation hook can't be used
export const toastSuccess = (message: string) => toast.success(message);
export const toastError = (message: string) => toast.error(message);
export const toastLoading = (message: string) => toast.loading(message);