import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { useToast } from "@/hooks/useToast";
import { useTranslation } from "react-i18next";

interface LikesContextType {
  likedCars: string[];
  toggleLike: (carId: string, onAuthRequired?: () => void) => void;
  isLiked: (carId: string) => boolean;
  syncGuestLikes: () => Promise<void>;
  clearGuestLikes: () => void;
}

const LikesContext = createContext<LikesContextType | undefined>(undefined);

const GUEST_LIKES_KEY = 'guestLikes';

export function LikesProvider({ children }: { children: ReactNode }) {
  const [likedCars, setLikedCars] = useState<string[]>([]);
  const { user } = useAuth();
  const toast = useToast();
  const { t } = useTranslation();

  // Load likes on mount and sync guest likes when user logs in
  useEffect(() => {
    if (user) {
      // Load user's likes from API
      loadUserLikes();
      // Sync any guest likes when user logs in
      syncGuestLikes();
    } else {
      // Load guest likes from localStorage
      loadGuestLikes();
    }
  }, [user]);

  // Set up beforeunload warning for guests with likes
  useEffect(() => {
    if (!user && likedCars.length > 0) {
      const handleBeforeUnload = (e: BeforeUnloadEvent) => {
        e.preventDefault();
        e.returnValue = t('likes.beforeUnloadWarning');
        return t('likes.beforeUnloadWarning');
      };

      window.addEventListener('beforeunload', handleBeforeUnload);
      return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }
  }, [user, likedCars.length, t]);

  const loadGuestLikes = () => {
    try {
      const savedLikes = localStorage.getItem(GUEST_LIKES_KEY);
      if (savedLikes) {
        setLikedCars(JSON.parse(savedLikes));
      }
    } catch (error) {
      console.error('Failed to load guest likes:', error);
    }
  };

  const saveGuestLikes = (likes: string[]) => {
    try {
      localStorage.setItem(GUEST_LIKES_KEY, JSON.stringify(likes));
    } catch (error) {
      console.error('Failed to save guest likes:', error);
    }
  };

  const loadUserLikes = async () => {
    if (!user) return;
    
    try {
      const response = await fetch(`/api/likes/user/${user.id}`);
      if (response.ok) {
        const likes = await response.json();
        setLikedCars(likes.map((like: any) => like.carId));
      }
    } catch (error) {
      console.error('Failed to load user likes:', error);
    }
  };

  const toggleLike = async (carId: string, onAuthRequired?: () => void) => {
    const isCurrentlyLiked = likedCars.includes(carId);
    
    // For guest users trying to like a car, show auth modal without updating state
    if (!user && !isCurrentlyLiked && onAuthRequired) {
      onAuthRequired();
      return;
    }

    const newLikedCars = isCurrentlyLiked 
      ? likedCars.filter(id => id !== carId)
      : [...likedCars, carId];

    // Update state optimistically
    setLikedCars(newLikedCars);

    if (user) {
      // Handle authenticated user
      try {
        if (isCurrentlyLiked) {
          await fetch(`/api/likes/${carId}`, { 
            method: 'DELETE',
            headers: { 
              'Content-Type': 'application/json',
              'x-user-id': user.id
            }
          });
        } else {
          await fetch('/api/likes', {
            method: 'POST',
            headers: { 
              'Content-Type': 'application/json',
              'x-user-id': user.id
            },
            body: JSON.stringify({ carId, userId: user.id })
          });
        }
      } catch (error) {
        console.error('Failed to update like:', error);
        // Revert the change on error
        setLikedCars(likedCars);
      }
    } else {
      // Handle guest user - only allow unlikes or show toast for likes
      saveGuestLikes(newLikedCars);
      if (!isCurrentlyLiked) {
        toast.success(t('likes.guestLikeMessage'));
      }
    }
    
    // Show success message for authenticated users when liking
    if (user && !isCurrentlyLiked) {
      toast.success(t('likes.vehicleSaved'));
    }
  };

  const syncGuestLikes = async () => {
    if (!user) return;

    try {
      const guestLikes = localStorage.getItem(GUEST_LIKES_KEY);
      if (!guestLikes) return;

      const carIds = JSON.parse(guestLikes);
      if (carIds.length === 0) return;

      // Sync each like to the database
      const syncPromises = carIds.map((carId: string) =>
        fetch('/api/likes', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'x-user-id': user.id
          },
          body: JSON.stringify({ carId, userId: user.id })
        })
      );

      await Promise.all(syncPromises);
      
      // Reload user likes and clear guest likes
      await loadUserLikes();
      clearGuestLikes();
      
      if (carIds.length > 0) {
        toast.raw.success(t('likes.syncSuccess', { count: carIds.length }));
      }
    } catch (error) {
      console.error('Failed to sync guest likes:', error);
      toast.raw.error(t('likes.syncError'));
    }
  };

  const clearGuestLikes = () => {
    localStorage.removeItem(GUEST_LIKES_KEY);
  };

  const isLiked = (carId: string) => {
    return likedCars.includes(carId);
  };

  return (
    <LikesContext.Provider value={{
      likedCars,
      toggleLike,
      isLiked,
      syncGuestLikes,
      clearGuestLikes
    }}>
      {children}
    </LikesContext.Provider>
  );
}

export function useLikes() {
  const context = useContext(LikesContext);
  if (context === undefined) {
    throw new Error('useLikes must be used within a LikesProvider');
  }
  return context;
}