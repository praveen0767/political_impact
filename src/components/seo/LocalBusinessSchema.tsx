export function LocalBusinessSchema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "name": "Political Impact",
    "alternateName": "Political Impact Intellectual Consulting",
    "url": "https://politicalimpact.in",
    "logo": "https://politicalimpact.in/main_logo.jpeg",
    "description": "India's premier electoral intelligence and strategic advisory firm based in Visakhapatnam. We architect strategies that define democratic outcomes.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "9-1-44/6 UMA arcade, new resapuvanipalem",
      "addressLocality": "Visakhapatnam",
      "addressRegion": "Andhra Pradesh",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-9059755856",
      "contactType": "customer service",
      "email": "sampathmula912@gmail.com",
      "availableLanguage": ["English", "Telugu", "Hindi"]
    },
    "sameAs": [
      "https://www.linkedin.com/in/sampath-mula-26b49b23a",
      "https://www.instagram.com/sampath_mula"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
