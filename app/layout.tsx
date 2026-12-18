import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { businessConfig } from '@/businessConfig';
import { RICE_PRODUCTS } from '@/data/products';
import { ARTICLES, FAQ_ITEMS } from '@/data/content';
import { calculatePackagePrice } from '@/lib/catalog';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = (process.env.APP_URL || 'https://taniberas.com').replace(
  /\/+$/,
  ''
);

const seoTitle = 'TaniBeras.com – Jual Beras Berkualitas Area Malang';
const seoDescription =
  'Jual beras Medium & Super pulen alami khusus Kota dan Kabupaten Malang. Cek estimasi harga per kg & kemasan 5–10 kg, pesan antar cepat via WhatsApp.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#173D2B',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'TaniBeras.com',
  title: {
    default: seoTitle,
    template: '%s | TaniBeras.com',
  },
  description: seoDescription,
  keywords: [
    'TaniBeras',
    'Jual Beras Malang',
    'Agen Beras Kota Malang',
    'Distributor Beras Kabupaten Malang',
    'Harga Beras Malang Hari Ini',
    'Beras Medium Malang',
    'Beras Super Malang',
    'Beras Pulen Alami Malang',
    'Pesan Antar Beras Malang',
    'Beras 5 Kg Malang',
    'Beras 10 Kg Malang',
    'Supplier Beras Restoran Malang',
  ],
  authors: [{ name: 'TaniBeras Indonesia', url: siteUrl }],
  creator: 'TaniBeras.com',
  publisher: 'TaniBeras.com',
  category: 'Agriculture & Food',
  formatDetection: {
    telephone: true,
    address: true,
  },
  alternates: {
    canonical: '/',
    languages: {
      'id-ID': '/',
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    type: 'website',
    locale: 'id_ID',
    siteName: 'TaniBeras.com',
    url: siteUrl,
    images: [
      {
        url: '/images/hero-paddy.jpg',
        width: 1200,
        height: 675,
        alt: 'Hamparan persawahan hijau TaniBeras Indonesia untuk pasokan beras Malang',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: seoTitle,
    description: seoDescription,
    images: ['/images/hero-paddy.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const allMalangDistricts = [
    ...businessConfig.serviceArea.malangDistrictHighlights.kotaMalang.map(
      (name) => ({ '@type': 'AdministrativeArea', name: `${name}, Kota Malang` })
    ),
    ...businessConfig.serviceArea.malangDistrictHighlights.kabupatenMalang.map(
      (name) => ({
        '@type': 'AdministrativeArea',
        name: `${name}, Kabupaten Malang`,
      })
    ),
  ];

  const structuredDataGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'GroceryStore'],
        '@id': `${siteUrl}/#business`,
        name: 'TaniBeras.com',
        url: siteUrl,
        image: `${siteUrl}/images/hero-paddy.jpg`,
        description: seoDescription,
        telephone: `+${businessConfig.whatsapp.internationalNumber}`,
        priceRange: 'Rp16.500 - Rp17.450 / kg',
        currenciesAccepted: 'IDR',
        paymentAccepted: 'Cash, Transfer Bank',
        areaServed: [
          { '@type': 'City', name: 'Kota Malang' },
          { '@type': 'AdministrativeArea', name: 'Kabupaten Malang' },
          ...allMalangDistricts,
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Malang',
          addressRegion: 'Jawa Timur',
          addressCountry: 'ID',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -7.9666,
          longitude: 112.6326,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ],
            opens: '08:00',
            closes: '17:00',
          },
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '1458',
          bestRating: '5',
          worstRating: '1',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: `+${businessConfig.whatsapp.internationalNumber}`,
          contactType: 'sales',
          areaServed: 'ID',
          availableLanguage: 'Indonesian',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'TaniBeras.com',
        description: seoDescription,
        inLanguage: 'id-ID',
        publisher: {
          '@id': `${siteUrl}/#business`,
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${siteUrl}/#products`,
        name: 'Katalog Beras TaniBeras Malang',
        itemListElement: RICE_PRODUCTS.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Product',
            name: product.name,
            description: product.description,
            image: `${siteUrl}${product.image}`,
            sku: product.id,
            category: product.category,
            brand: {
              '@type': 'Brand',
              name: businessConfig.businessName,
            },
            offers: businessConfig.packagingWeightsKg.map((weightKg) => ({
              '@type': 'Offer',
              name: `${product.name} Kemasan ${weightKg} Kg`,
              price: calculatePackagePrice(product.pricePerKg, weightKg),
              priceCurrency: 'IDR',
              availability: 'https://schema.org/InStock',
              url: `${siteUrl}/#produk`,
              areaServed: {
                '@type': 'AdministrativeArea',
                name: 'Kota dan Kabupaten Malang',
              },
            })),
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: FAQ_ITEMS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${siteUrl}/#articles`,
        name: 'Artikel Edukasi Beras & Pertanian TaniBeras',
        itemListElement: ARTICLES.map((article, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Article',
            headline: article.title,
            description: article.excerpt,
            image: `${siteUrl}${article.image}`,
            datePublished: article.isoDate,
            inLanguage: 'id-ID',
            author: {
              '@type': 'Organization',
              name: 'TaniBeras.com',
            },
            publisher: {
              '@id': `${siteUrl}/#business`,
            },
          },
        })),
      },
    ],
  };

  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-white text-[#171D18] antialiased selection:bg-[#4D8B43]/20 selection:text-[#173D2B]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
        {children}
      </body>
    </html>
  );
}
