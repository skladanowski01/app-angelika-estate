const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://angelikakowalska.com';

export function JsonLd() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Angelika Kowalska — Private Estate Management, Housekeeping & Catering',
    url: SITE_URL,
    telephone: '+48 698 315 875',
    email: 'akowalska.business@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '6 Ruelle Centrale',
      postalCode: '06420',
      addressLocality: 'Isola Village',
      addressCountry: 'FR',
    },
    areaServed: [
      { '@type': 'Country', name: 'Poland' },
      { '@type': 'Country', name: 'France' },
      { '@type': 'Country', name: 'Monaco' },
    ],
    knowsLanguage: ['pl', 'en'],
    paymentAccepted: 'Invoice, Credit Card, Card Terminal',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Luxury Estate, Housekeeping & Catering Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Private Estate Management & Luxury Housekeeping',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Private Catering & Event Support',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Hospitality, Airbnb & Booking Turnovers, Linen Care',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Post-Construction Cleaning, Kärcher Steam & Car Detailing',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Bespoke Concierge, Personal & Care Assistant',
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
