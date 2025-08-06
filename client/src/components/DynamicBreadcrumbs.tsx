import { type Car } from '@shared/schema';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'wouter';
import { Home } from 'lucide-react';
import { generateBreadcrumbs, type BreadcrumbItem } from '@/utils/breadcrumbs';

interface DynamicBreadcrumbsProps {
  car: Car;
  className?: string;
}

export default function DynamicBreadcrumbs({ car, className = '' }: DynamicBreadcrumbsProps) {
  const { t } = useTranslation();
  const [, navigate] = useLocation();
  
  const breadcrumbs = generateBreadcrumbs(car, t);
  
  const handleBreadcrumbClick = (item: BreadcrumbItem) => {
    if (item.isClickable && item.path) {
      navigate(item.path);
    }
  };
  
  return (
    <nav className={`flex items-center space-x-2 text-sm text-gray-600 ${className}`}>
      {breadcrumbs.map((item, index) => (
        <div key={index} className="flex items-center">
          {/* Add home icon to first breadcrumb if it's home */}
          {index === 0 && item.path === '/' && (
            <Home className="w-4 h-4 mr-1" />
          )}
          
          {item.isClickable ? (
            <button
              onClick={() => handleBreadcrumbClick(item)}
              className="hover:text-orange-primary transition-colors"
            >
              {item.label}
            </button>
          ) : (
            <span className="text-gray-900 font-medium">
              {item.label}
            </span>
          )}
          
          {/* Add separator if not last item */}
          {index < breadcrumbs.length - 1 && (
            <span className="mx-2">/</span>
          )}
        </div>
      ))}
    </nav>
  );
}