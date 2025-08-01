import { type Car } from "@shared/schema";

export function generateCarSlug(car: Car): string {
  const year = car.year;
  const make = car.make.toLowerCase().replace(/[^a-z0-9]/g, '-');
  const model = car.model.toLowerCase().replace(/[^a-z0-9]/g, '-');
  const id = car.id.slice(0, 8); // First 8 chars of UUID for uniqueness
  
  return `${year}-${make}-${model}-${id}`;
}

export function generateAgencySlug(agencyName: string, id: string): string {
  const name = agencyName.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '') // Remove special chars
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .replace(/^-|-$/g, ''); // Remove leading/trailing hyphens
  
  const shortId = id.slice(0, 8);
  return `${name}-${shortId}`;
}

export function generateCarStructuredData(car: Car, sellerData?: any) {
  const basePrice = parseFloat(car.price);
  const currency = car.currency === 'USD' ? 'USD' : 'CRC';
  
  return {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    "@id": `https://masautos.replit.app/car/${generateCarSlug(car)}`,
    "name": `${car.year} ${car.make} ${car.model}`,
    "brand": {
      "@type": "Brand",
      "name": car.make
    },
    "model": car.model,
    "vehicleModelDate": car.year.toString(),
    "mileageFromOdometer": {
      "@type": "QuantitativeValue",
      "value": car.mileage,
      "unitCode": "KMT"
    },
    "offers": {
      "@type": "Offer",
      "price": basePrice,
      "priceCurrency": currency,
      "availability": car.status === 'available' ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "itemCondition": car.condition === 'new' ? "https://schema.org/NewCondition" : "https://schema.org/UsedCondition",
      "seller": sellerData ? {
        "@type": sellerData.user.role === 'agency' ? "Organization" : "Person",
        "name": sellerData.user.role === 'agency' 
          ? sellerData.agency?.name 
          : `${sellerData.user.firstName} ${sellerData.user.lastName}`
      } : undefined
    },
    "vehicleConfiguration": car.type,
    "fuelType": car.fuelType,
    "vehicleTransmission": car.transmission || "Unknown",
    "color": car.exteriorColor || "Unknown",
    "description": car.description,
    "image": car.images?.[0] || "/placeholder-car.jpg",
    "url": `https://masautos.replit.app/car/${generateCarSlug(car)}`
  };
}

export function generateOrganizationStructuredData(agency: any) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `https://masautos.replit.app/agency/${generateAgencySlug(agency.name, agency.id)}`,
    "name": agency.name,
    "description": agency.description,
    "address": agency.address ? {
      "@type": "PostalAddress",
      "streetAddress": agency.address,
      "addressLocality": agency.canton,
      "addressRegion": agency.provincia,
      "addressCountry": "CR"
    } : undefined,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": agency.contactPhone,
      "email": agency.contactEmail,
      "contactType": "customer service"
    },
    "url": `https://masautos.replit.app/agency/${generateAgencySlug(agency.name, agency.id)}`,
    "logo": agency.logoUrl
  };
}

export function generateWebsiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://masautos.replit.app",
    "name": "MasAutos",
    "description": "Compra y vende autos en Costa Rica. La plataforma líder de vehículos nuevos y usados.",
    "url": "https://masautos.replit.app",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://masautos.replit.app/?search={search_term_string}",
      "query-input": "required name=search_term_string"
    },
    "publisher": {
      "@type": "Organization",
      "name": "MasAutos",
      "url": "https://masautos.replit.app"
    }
  };
}