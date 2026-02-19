import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const url = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    // In a real app, you would fetch your dynamic routes here (e.g., from an API)
    const routes = [
        '',
        '/about',
        '/contact',
        '/properties',
    ].map((route) => ({
        url: `${url}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    return routes;
}
