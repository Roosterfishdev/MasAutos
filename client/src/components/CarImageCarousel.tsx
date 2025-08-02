import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CarImage from '@/components/CarImage';

interface CarImageCarouselProps {
  images: string[];
  alt: string;
  className?: string;
}

export default function CarImageCarousel({ images, alt, className = '' }: CarImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Default fallback image if no images provided
  const imageList = images && images.length > 0 
    ? images 
    : ["https://images.unsplash.com/photo-1494976688502-611a91be24b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"];

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? imageList.length - 1 : prevIndex - 1
    );
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => 
      prevIndex === imageList.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex(index);
  };

  // Only show controls if there are multiple images
  const showControls = imageList.length > 1;

  return (
    <div className={`relative ${className}`}>
      <CarImage
        imagePath={imageList[currentIndex]}
        alt={alt}
        className="w-full h-48 object-cover"
      />
      
      {showControls && (
        <>
          {/* Navigation arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          
          {/* Dot indicators */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
            {imageList.map((_, index) => (
              <button
                key={index}
                onClick={(e) => goToSlide(index, e)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-white' : 'bg-white/50'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}