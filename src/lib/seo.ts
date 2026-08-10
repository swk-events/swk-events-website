import type { Metadata } from 'next';

export const SITE_URL = 'https://swkeventplanner.ae';
export const SITE_NAME = 'SwK Event Planner';
export const SITE_TAGLINE = 'Luxury & Corporate Events Dubai';

export const DEFAULT_DESCRIPTION =
  'SwK Event Planner is a Dubai-based event management company specializing in delivering exceptional events with precision, creativity, and flawless execution. Led by founder Suzan Kouli.';

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} · ${SITE_TAGLINE}`,
} as const;

export const SITE_KEYWORDS = [
  'event management Dubai',
  'luxury events Dubai',
  'corporate events Dubai',
  'wedding planner Dubai',
  'product launch events Dubai',
  'gala dinners Dubai',
  'event planner UAE',
  'SwK Event Planner',
  'Suzan Kouli',
];

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
};

/** Build consistent Metadata (title, canonical, Open Graph, Twitter, robots). */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  image = DEFAULT_OG_IMAGE.url,
  noIndex = false,
}: PageMetaInput): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const absoluteTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    keywords: keywords ?? SITE_KEYWORDS,
    alternates: {
      canonical: path.startsWith('/') ? path : `/${path}`,
    },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title: absoluteTitle,
      description,
      locale: 'en_AE',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: absoluteTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: absoluteTitle,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

/** Organization + LocalBusiness JSON-LD for the homepage / sitewide. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/swk-logo.png`,
        email: 'suzan@swkeventplanner.ae',
        sameAs: [
          'https://instagram.com/swkeventplanner',
          'https://facebook.com/swkeventplanner',
        ],
        founder: {
          '@type': 'Person',
          name: 'Suzan Kouli',
          jobTitle: 'Managing Director',
        },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#localbusiness`,
        name: SITE_NAME,
        image: `${SITE_URL}/og-image.png`,
        url: SITE_URL,
        email: 'suzan@swkeventplanner.ae',
        description: DEFAULT_DESCRIPTION,
        priceRange: '$$$$',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dubai',
          addressCountry: 'AE',
        },
        areaServed: {
          '@type': 'City',
          name: 'Dubai',
        },
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en-AE',
      },
    ],
  };
}
