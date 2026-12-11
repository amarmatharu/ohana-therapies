import React from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import {
  BUSINESS_EMAIL,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONE_E164,
  BUSINESS_URL,
  SERVICE_AREA_AND,
  SERVICE_AREA_SHORT,
  areaServedSchema,
} from '../constants/business';

const SEO = ({ 
  title, 
  description, 
  keywords, 
  structuredData,
  breadcrumbs,
  image,
  type = 'website'
}) => {
  const location = useLocation();
  const pathname = location.pathname === '/' ? '/' : location.pathname.replace(/\/$/, '') || '/';
  const canonicalUrl = `${BUSINESS_URL}${pathname === '/' ? '/' : pathname}`;
  const shareImage = image || `${BUSINESS_URL}/logo512.png`;

  // Construct breadcrumb schema if provided
  const breadcrumbSchema = breadcrumbs ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  } : null;

  // Service-area MedicalBusiness: no street address (home-based practice).
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "LocalBusiness"],
    "@id": `${BUSINESS_URL}/#organization`,
    "name": BUSINESS_NAME,
    "alternateName": "Ohana ABA Therapy",
    "description": `In-home ABA therapy for children with autism in ${SERVICE_AREA_AND}, California. Family-centered care with insurance support.`,
    "url": BUSINESS_URL,
    "logo": `${BUSINESS_URL}/logo.png`,
    "image": `${BUSINESS_URL}/logo.png`,
    "priceRange": "$$",
    "telephone": BUSINESS_PHONE_E164,
    "email": BUSINESS_EMAIL,
    "areaServed": areaServedSchema,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "San Jose",
      "addressRegion": "CA",
      "addressCountry": "US"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": BUSINESS_HOURS.opens,
        "closes": BUSINESS_HOURS.closes
      }
    ],
    "sameAs": [
      "https://www.facebook.com/ohanatherapies/",
      "https://www.linkedin.com/company/ohana-therapies"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "ABA Therapy Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "In-Home ABA Therapy",
            "description": `Personalized applied behavior analysis therapy conducted in your home in ${SERVICE_AREA_SHORT}`
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Autism Therapy Services",
            "description": "Comprehensive autism spectrum disorder therapy and support"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Family Training & Support",
            "description": "Training programs for families to support child development"
          }
        }
      ]
    }
  };

  const extraSchemas = Array.isArray(structuredData)
    ? structuredData
    : structuredData
      ? [structuredData]
      : [];

  return (
    <>
      <link rel="alternate" href={`${BUSINESS_URL}/llms.txt`} type="text/plain" title="LLMs Text" />
      <link rel="alternate" href={`${BUSINESS_URL}/llms.txt`} hrefLang="en" />
      <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta charSet="utf-8" />
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={BUSINESS_NAME} />
      <meta property="og:image" content={shareImage} />
      <meta property="og:image:alt" content={title} />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={shareImage} />
      <meta name="twitter:image:alt" content={title} />
      
      {/* Additional Meta Tags */}
      <meta name="author" content={BUSINESS_NAME} />
      <meta name="language" content="English" />
      <meta name="geo.region" content="US-CA" />
      <meta name="geo.placename" content={SERVICE_AREA_SHORT} />
      
      {/* Core LocalBusiness / MedicalBusiness Schema - Always Include */}
      <script type="application/ld+json">
        {JSON.stringify(localBusinessSchema)}
      </script>
      
      {/* Additional Structured Data */}
      {extraSchemas.map((schema, index) => (
        <script type="application/ld+json" key={`structured-data-${index}`}>
          {JSON.stringify(schema)}
        </script>
      ))}
      
      {/* Breadcrumb Schema */}
      {breadcrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      )}
    </Helmet>
    </>
  );
};

export default SEO;
