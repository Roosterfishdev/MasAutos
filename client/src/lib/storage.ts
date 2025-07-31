import { supabase } from './supabase';

// Create the car-images bucket if it doesn't exist
export async function ensureCarImagesBucket() {
  try {
    // First check if bucket exists
    const { data: buckets, error: listError } = await supabase.storage.listBuckets();
    
    if (listError) {
      console.error('Error listing buckets:', listError);
      return false;
    }

    const bucketExists = buckets?.some(bucket => bucket.name === 'car-images');
    
    if (!bucketExists) {
      // Create the bucket if it doesn't exist
      const { error: createError } = await supabase.storage.createBucket('car-images', {
        public: false,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
        fileSizeLimit: 2097152 // 2MB
      });

      if (createError) {
        console.error('Error creating bucket:', createError);
        return false;
      }
      
      console.log('Created car-images bucket successfully');
    }
    
    return true;
  } catch (error) {
    console.error('Error ensuring bucket exists:', error);
    return false;
  }
}

export async function uploadCarImage(file: File, carId: string): Promise<string> {
  // Ensure bucket exists before uploading
  const bucketReady = await ensureCarImagesBucket();
  if (!bucketReady) {
    throw new Error('Failed to prepare storage bucket');
  }

  const fileExt = file.name.split('.').pop()?.toLowerCase();
  const fileName = `${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}_${Date.now()}.${fileExt}`;
  const filePath = `cars/${carId}/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from('car-images')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: true
    });

  if (uploadError) {
    throw new Error(`Failed to upload image: ${uploadError.message}`);
  }

  return filePath;
}

export async function getCarImageUrl(imagePath: string): Promise<string> {
  // If the path is already a full URL (like our current Unsplash URLs), use it directly
  if (imagePath.startsWith('http')) {
    return imagePath;
  }

  // Generate signed URL for Supabase Storage paths
  const { data, error } = await supabase.storage
    .from('car-images')
    .createSignedUrl(imagePath, 24 * 60 * 60); // 24 hours

  if (error) {
    console.error('Error generating signed URL:', error);
    // Return a fallback image if URL generation fails
    return 'https://images.unsplash.com/photo-1494976688502-611a91be24b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600';
  }

  return data.signedUrl;
}