import { Metadata } from 'next';

interface SEOProps {
    title?: string;
    description?: string;
    canonical?: string;
    ogImage?: string;
    noIndex?: boolean;
}

const DEFAULT_SEO = {
    title: 'Arya Stay Marketplace',
    description: 'Luxury Living, Anywhere You Go.',
    siteName: 'Arya Stay',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    ogImage: '/og.png',
    twitterHandle: '@aryastay',
};

export function constructMetadata({
    title,
    description,
    canonical,
    ogImage,
    noIndex = false,
}: SEOProps = {}): Metadata {
    const fullTitle = title ? `${title} | ${DEFAULT_SEO.siteName}` : DEFAULT_SEO.title;
    const fullDescription = description || DEFAULT_SEO.description;
    const url = canonical ? `${DEFAULT_SEO.url}${canonical}` : DEFAULT_SEO.url;

    return {
        title: fullTitle,
        description: fullDescription,
        openGraph: {
            title: fullTitle,
            description: fullDescription,
            url,
            siteName: DEFAULT_SEO.siteName,
            images: [
                {
                    url: ogImage || DEFAULT_SEO.ogImage,
                    width: 1200,
                    height: 630,
                    alt: 'Arya Stay Marketplace',
                },
            ],
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: fullTitle,
            description: fullDescription,
            images: [ogImage || DEFAULT_SEO.ogImage],
            creator: DEFAULT_SEO.twitterHandle,
        },
        alternates: {
            canonical: url,
        },
        robots: {
            index: !noIndex,
            follow: !noIndex,
        },
        metadataBase: new URL(DEFAULT_SEO.url),
    };
}
