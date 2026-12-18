import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.APP_URL || 'https://taniberas.com').replace(
    /\/+$/,
    ''
  );
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'daily',
      priority: 1.0,
      images: [
        `${baseUrl}/images/hero-paddy.jpg`,
        `${baseUrl}/images/rice-packaging.jpg`,
        `${baseUrl}/images/rice-milling.jpg`,
        `${baseUrl}/images/rice-bowls.jpg`,
        `${baseUrl}/images/harvest-modern.jpg`,
        `${baseUrl}/images/farmer-field.jpg`,
      ],
    },
  ];
}
