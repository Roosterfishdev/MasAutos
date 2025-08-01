import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
  structuredData?: any;
  noIndex?: boolean;
}

export default function SEO({ 
  title, 
  description, 
  image = "/logo.png", 
  url, 
  type = "website",
  structuredData,
  noIndex = false 
}: SEOProps) {
  const { t, i18n } = useTranslation();
  
  const siteName = "MasAutos";
  const defaultTitle = t('seo.defaultTitle', 'MasAutos - Compra y Vende Autos en Costa Rica');
  const defaultDescription = t('seo.defaultDescription', 'Encuentra tu auto perfecto o vende el tuyo en la plataforma líder de autos en Costa Rica. Miles de vehículos disponibles.');
  
  const finalTitle = title ? `${title} | ${siteName}` : defaultTitle;
  const finalUrl = url || window.location.href;
  const currentLang = i18n.language === 'es' ? 'es' : 'en';
  const locale = currentLang === 'es' ? 'es_CR' : 'en_CR';

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <html lang={currentLang} />
      <title>{finalTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta name="language" content={locale} />
      <link rel="canonical" href={finalUrl} />
      
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      
      {/* Open Graph Tags */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={finalUrl} />
      <meta property="og:locale" content={locale} />
      
      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@MasAutos" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
      <meta name="twitter:image" content={image} />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}