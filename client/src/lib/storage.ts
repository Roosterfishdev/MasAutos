import { supabase } from './supabase';

// Check if bucket exists and is accessible
export async function checkBucketAccess() {
  try {
    // Try to list files in the bucket to check if it exists and is accessible
    const { data, error } = await supabase.storage
      .from('car-images')
      .list('', { limit: 1 });

    if (error) {
      console.log('Bucket access check failed:', error.message);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error checking bucket access:', error);
    return false;
  }
}

export async function uploadCarImage(file: File, carId: string): Promise<string> {
  // Check if bucket exists first
  const bucketExists = await checkBucketAccess();
  
  if (!bucketExists) {
    console.log('Supabase bucket not available, will use data URL fallback');
    throw new Error('Storage bucket not available');
  }
  
  // Generate file path
  const fileExt = file.name.split('.').pop()?.toLowerCase();
  const fileName = `${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}_${Date.now()}.${fileExt}`;
  const filePath = `cars/${carId}/${fileName}`;
  
  // Upload to Supabase Storage
  const { data, error } = await supabase.storage
    .from('car-images')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) {
    console.error('Error uploading to Supabase:', error);
    throw error;
  }

  return data.path;
}

export async function getCarImageUrl(imagePath: string): Promise<string> {
  // If the path is already a full URL (like data URLs or external URLs), use it directly
  if (imagePath.startsWith('http') || imagePath.startsWith('data:')) {
    return imagePath;
  }

  // Generate signed URL for Supabase Storage paths
  const { data, error } = await supabase.storage
    .from('car-images')
    .createSignedUrl(imagePath, 24 * 60 * 60); // 24 hours

  if (error) {
    console.error('Error generating signed URL:', error);
    // Return a high-quality car placeholder image if URL generation fails
    return 'https://images.unsplash.com/photo-1494976688502-611a91be24b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600';
  }

  return data.signedUrl;
}