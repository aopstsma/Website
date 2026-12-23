import type { Metadata } from 'next';

export const BASE_URL = 'https://www.aopstsma.in';

/* ============================================================
   Default Metadata — Applied to every page via layout.tsx
   ============================================================ */

export const defaultMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'AOPSTSMA — All Orissa Private Secondary Training Schools Management Association (Estd. 1980)',
    template: '%s | AOPSTSMA Official State Portal',
  },
  description:
    'Official apex statutory portal of All Orissa Private Secondary Training Schools Management Association (Regd No. 41082612277, DARPAN ID: OR/2026/1255091). Representing 90 recognized member institutions across 5 administrative zones of Odisha. High Court precedent decrees, student fee verification, and government circulars.',
  keywords: [
    'AOPSTSMA',
    'All Orissa Private Secondary Training Schools Management Association',
    'Odisha Teacher Training Schools',
    'Secondary Training School Odisha',
    'CT School Odisha Registration',
    'Orissa High Court School Precedent Judgment',
    'S&ME Department Odisha Circulars',
    'Bhubaneswar Zone Member Schools',
    'Baleswar Zone Member Schools',
    'Cuttack Zone Member Schools',
    'Sambalpur Zone Member Schools',
    'Berhampur Zone Member Schools',
    'Teacher Training College Fee Portal Odisha',
    'CT Examination Odisha',
    'BSE Odisha Training Schools',
    'Private School Association Odisha',
  ],
  authors: [{ name: 'AOPSTSMA Central Secretariat' }],
  creator: 'AOPSTSMA Secretariat',
  publisher: 'All Orissa Private Secondary Training Schools Management Association',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: BASE_URL,
    siteName: 'AOPSTSMA Official Portal',
    title: 'AOPSTSMA — All Orissa Private Secondary Training Schools Management Association',
    description:
      'Apex statutory management association representing 90 recognized private secondary teacher training schools in Odisha since 1980.',
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'AOPSTSMA — All Orissa Private Secondary Training Schools Management Association — Official Portal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AOPSTSMA — Apex Teacher Education Body of Odisha',
    description:
      'Official portal for 90 recognized private secondary training schools across Odisha. High Court landmark orders and verification.',
    images: [`${BASE_URL}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Replace with real verification code from Google Search Console
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
    // Bing Webmaster Tools verification
    other: {
      'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || '',
    },
  },
};

/* ============================================================
   Per-Page Metadata Helper
   Usage:  export const metadata = createPageMetadata('/about', { ... });
   ============================================================ */

export function createPageMetadata(
  path: string,
  overrides: Partial<Metadata>
): Metadata {
  const canonicalUrl = `${BASE_URL}${path}`;
  return {
    ...overrides,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      url: canonicalUrl,
      ...(overrides.openGraph as Record<string, unknown> || {}),
    },
  };
}

/* ============================================================
   JSON-LD Structured Data — Google Rich Snippets & AEO
   ============================================================ */

export const organizationSchema = {
  '@type': 'EducationalOrganization',
  '@id': `${BASE_URL}/#organization`,
  name: 'All Orissa Private Secondary Training Schools Management Association',
  alternateName: ['AOPSTSMA', 'Odisha Secondary Training Schools Association'],
  url: BASE_URL,
  logo: `${BASE_URL}/assets/img/aopstsma-seal.jpg`,
  image: `${BASE_URL}/og-image.jpg`,
  foundingDate: '1980',
  identifier: 'Regd. No. 41082612277 (DARPAN: OR/2026/1255091)',
  registrationDate: '2026-10-05',
  description:
    'Registered Trust under The Indian Trusts Act, 1882 (Sub-Registrar, Khordha) representing 90 recognized private secondary training schools across 5 regional zones and 30 districts of Odisha.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Plot No-75/996, Road No 6A, Mahavir Nagar, Samantarapur, PO-Old Town',
    addressLocality: 'Bhubaneswar',
    addressRegion: 'Odisha',
    postalCode: '751002',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-6370987576',
    contactType: 'customer service',
    email: 'info@aopstsma.in',
    areaServed: 'Odisha, India',
    availableLanguage: ['English', 'Odia', 'Hindi'],
  },
  areaServed: {
    '@type': 'State',
    name: 'Odisha',
  },
  sameAs: [
    'https://www.aopstsma.in',
  ],
};

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  url: BASE_URL,
  name: 'AOPSTSMA Official State Portal',
  description: 'Official apex statutory portal representing 90 recognized secondary training institutions of Odisha.',
  publisher: {
    '@id': `${BASE_URL}/#organization`,
  },
  inLanguage: 'en-IN',
  potentialAction: {
    '@type': 'SearchAction',
    target: `${BASE_URL}/schools?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

// AEO (Answer Engine Optimization) FAQ Schema for ChatGPT, Perplexity, Gemini, Google SGE
export const faqSchema = {
  '@type': 'FAQPage',
  '@id': `${BASE_URL}/#faq`,
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is AOPSTSMA?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'AOPSTSMA (All Orissa Private Secondary Training Schools Management Association) is a registered Trust under The Indian Trusts Act, 1882 (Regd. No. 41082612277, NITI Aayog DARPAN ID: OR/2026/1255091), representing 90 recognized private Secondary Training (C.T.) Schools across 5 regional zones and 30 districts of Odisha.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many member institutions and zones are under AOPSTSMA?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'AOPSTSMA governs 90 recognized member institutions structured across 5 regional administrative zones: Baleswar Zone (40 schools), Central Zone / Cuttack (24 schools), Bhubaneswar Zone (15 schools), Sambalpur Zone (9 schools), and Berhampur Zone (2 schools).',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the landmark High Court judgments regarding AOPSTSMA member schools?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Landmark rulings by the Hon\'ble High Court of Orissa include Writ Petition (C) No. 5640 of 2009 and W.P.(C) No. 10372 of 2008 presided by The Hon\'ble Justice M. M. Das, which secured candidate eligibility, validated examination appearance, protected teacher training course recognition, and safeguarded student fee deposits.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can member schools pay annual affiliation fees or verify student enrollments?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Authorized member institutions can pay annual affiliation fees, legal welfare dues, and submit batch student enrollment sheets online via the official AOPSTSMA Payment Portal at www.aopstsma.in/pay using instant UPI (aopstsma@sbi), NEFT/RTGS bank transfer, or offline Secretariat deposit challans.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is the AOPSTSMA registered office located?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The registered office of AOPSTSMA is at Plot No-75/996, Road No 6A, Mahavir Nagar, Samantarapur, PO-Old Town, Bhubaneswar, Khordha, Odisha — 751002, and the correspondence office is at PL-4971/8, V.S.S. Nagar, PO-Saheed Nagar, Bhubaneswar, Khordha, Odisha — 751007. Contact: +91 63709 87576, Email: info@aopstsma.in.',
      },
    },
  ],
};

// Unified JSON-LD Graph for Google Rich Results & AEO AI Search
export const structuredDataGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    organizationSchema,
    websiteSchema,
    faqSchema,
  ],
};
