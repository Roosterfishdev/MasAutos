import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface CarImageProps {
  imagePath: string;
  alt: string;
  className?: string;
}

export default function CarImage({ imagePath, alt, className = '' }: CarImageProps) {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const getSignedUrl = async () => {
      try {
        setLoading(true);
        setError(false);
        
        // If the path is already a full URL (like our current Unsplash URLs), use it directly
        if (imagePath.startsWith('http')) {
          setImageUrl(imagePath);
          setLoading(false);
          return;
        }
        
        // Generate signed URL for Supabase Storage paths
        const { data, error } = await supabase.storage
          .from('car-images')
          .createSignedUrl(imagePath, 24 * 60 * 60); // 24 hours
        
        if (error) {
          console.error('Error generating signed URL:', error);
          setError(true);
        } else if (data?.signedUrl) {
          setImageUrl(data.signedUrl);
        }
      } catch (err) {
        console.error('Error:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    getSignedUrl();
  }, [imagePath]);

  if (loading) {
    return (
      <div className={`bg-gray-200 animate-pulse flex items-center justify-center ${className}`}>
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  if (error || !imageUrl) {
    return (
      <div className={`bg-gray-200 flex items-center justify-center ${className}`}>
        <div className="text-gray-400">Failed to load image</div>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}