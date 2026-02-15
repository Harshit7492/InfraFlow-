import { Metadata } from 'next';

export const siteConfig = {
    name: 'TechFlow IT Services',
    description: 'Enterprise-grade software engineering, cloud architecture, and digital transformation for modern businesses.',
    url: 'https://techflow.example.com',
    primaryColor: '#0066FF',
};

export function constructMetadata({
    title = siteConfig.name,
    description = siteConfig.description,
    image = '/og-image.png',
    noIndex = false,
}: {
    title?: string;
    description?: string;
    image?: string;
    noIndex?: boolean;
} = {}): Metadata {
    return {
        title: {
            default: title,
            template: `%s | ${siteConfig.name}`,
        },
        description,
        openGraph: {
            title,
            description,
            images: [{ url: image }],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [image],
            creator: '@techflow',
        },
        icons: '/favicon.ico',
        metadataBase: new URL(siteConfig.url),
        ...(noIndex && {
            robots: {
                index: false,
                follow: false,
            },
        }),
    };
}

export function JsonLd() {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        'name': siteConfig.name,
        'operatingSystem': 'Web',
        'applicationCategory': 'BusinessApplication',
        'offers': {
            '@type': 'Offer',
            'price': '0',
            'priceCurrency': 'USD',
        },
        'aggregateRating': {
            '@type': 'AggregateRating',
            'ratingValue': '4.9',
            'ratingCount': '124',
        },
        'provider': {
            '@type': 'Organization',
            'name': siteConfig.name,
            'url': siteConfig.url,
            'logo': `${siteConfig.url}/logo.png`,
        },
        'description': siteConfig.description,
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
