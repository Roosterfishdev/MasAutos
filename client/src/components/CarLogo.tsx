import { getCarLogoComponent } from "@/lib/car-logos";
import * as CardogIcons from '@cardog-icons/react';

interface CarLogoProps {
  make: string;
  size?: number;
  className?: string;
}

export function CarLogo({ make, size = 24, className = "" }: CarLogoProps) {
  const logoComponentName = getCarLogoComponent(make);
  
  if (!logoComponentName) {
    // Fallback to a generic car icon if no specific logo exists
    return (
      <div 
        className={`flex items-center justify-center bg-gray-100 rounded ${className}`}
        style={{ width: size, height: size }}
      >
        <span className="text-xs font-medium text-gray-500">
          {make.charAt(0)}
        </span>
      </div>
    );
  }

  // Dynamically get the logo component from CardogIcons
  const LogoComponent = (CardogIcons as any)[logoComponentName];
  
  if (!LogoComponent) {
    // Fallback if component doesn't exist
    return (
      <div 
        className={`flex items-center justify-center bg-gray-100 rounded ${className}`}
        style={{ width: size, height: size }}
      >
        <span className="text-xs font-medium text-gray-500">
          {make.charAt(0)}
        </span>
      </div>
    );
  }

  return (
    <LogoComponent 
      width={size} 
      height={size} 
      className={className}
    />
  );
}