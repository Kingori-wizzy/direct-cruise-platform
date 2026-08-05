import { useEffect } from 'react';
import { brand } from '../../brand/brand';

/**
 * Inject Organization + TravelAgency JSON-LD once on mount of layout/home.
 */
export default function StructuredData() {
  useEffect(() => {
    const id = 'nq-structured-data';
    if (document.getElementById(id)) return;

    const data = {
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      name: brand.name,
      description: brand.valueProposition,
      url: brand.website,
      email: brand.email,
      telephone: brand.phone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Westlands',
        addressRegion: 'Nairobi',
        addressCountry: 'KE',
      },
      slogan: brand.tagline,
      image: `${brand.website}${brand.assets.logoMark}`,
      areaServed: ['KE', 'EU'],
      priceRange: '$$-$$$',
    };

    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);

    return () => {
      document.getElementById(id)?.remove();
    };
  }, []);

  return null;
}
