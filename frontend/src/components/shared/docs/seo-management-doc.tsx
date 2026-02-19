import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { InfoIcon, CheckCircleIcon } from 'lucide-react';

export function SeoManagementDoc() {
    return (
        <div className="max-w-4xl space-y-8">
            <Alert>
                <InfoIcon />
                <AlertTitle>SEO Best Practices</AlertTitle>
                <AlertDescription>
                    This project follows Next.js App Router SEO standards with comprehensive metadata management.
                </AlertDescription>
            </Alert>

            <Card>
                <CardHeader>
                    <CardTitle>Overview</CardTitle>
                    <CardDescription>
                        SEO implementation using Next.js Metadata API
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>
                        All pages use the <code className="bg-muted px-2 py-1 rounded">constructMetadata</code> helper
                        from <code className="bg-muted px-2 py-1 rounded">lib/seo.ts</code> to generate consistent,
                        SEO-optimized metadata.
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Metadata Configuration</CardTitle>
                    <CardDescription>
                        Every page must export metadata
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold mb-2">Required Metadata Fields:</h3>
                        <ul className="space-y-2 ml-4">
                            <li className="flex items-start gap-2">
                                <CheckCircleIcon className="size-4 mt-1 text-green-600" />
                                <span><strong>Title:</strong> Page title with site name</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircleIcon className="size-4 mt-1 text-green-600" />
                                <span><strong>Description:</strong> Concise page description</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircleIcon className="size-4 mt-1 text-green-600" />
                                <span><strong>Canonical URL:</strong> Unique page URL</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircleIcon className="size-4 mt-1 text-green-600" />
                                <span><strong>OpenGraph:</strong> Social media preview</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircleIcon className="size-4 mt-1 text-green-600" />
                                <span><strong>Twitter Card:</strong> Twitter preview</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircleIcon className="size-4 mt-1 text-green-600" />
                                <span><strong>Icons:</strong> Favicon configuration</span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-muted p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Example Usage:</h4>
                        <pre className="text-sm overflow-x-auto">
{`import { constructMetadata } from '@/lib/seo';

export const metadata = constructMetadata({
  title: 'Welcome to Arya Stay',
  description: 'Experience luxury living...',
  canonical: '/',
});`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>SEO Helper Function</CardTitle>
                    <CardDescription>
                        Located at lib/seo.ts
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold mb-2">Features:</h3>
                        <ul className="space-y-2 ml-4 list-disc">
                            <li>Automatic title formatting with site name</li>
                            <li>Default fallback values</li>
                            <li>Canonical URL generation</li>
                            <li>OpenGraph image configuration</li>
                            <li>Twitter card setup</li>
                            <li>Robots meta tags</li>
                            <li>Favicon management</li>
                        </ul>
                    </div>

                    <div className="bg-muted p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Default Configuration:</h4>
                        <pre className="text-sm overflow-x-auto">
{`const DEFAULT_SEO = {
  title: 'Arya Stay Marketplace',
  description: 'Luxury Living, Anywhere You Go.',
  siteName: 'Arya Stay',
  url: process.env.NEXT_PUBLIC_APP_URL,
  ogImage: '/og.png',
  twitterHandle: '@aryastay',
};`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Robots & Sitemap</CardTitle>
                    <CardDescription>
                        Automated SEO files
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold mb-2">Robots.txt</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                            Located at <code className="bg-muted px-2 py-1 rounded">app/robots.ts</code>
                        </p>
                        <p className="text-sm">
                            Automatically generated to control search engine crawling behavior.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">Sitemap.xml</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                            Located at <code className="bg-muted px-2 py-1 rounded">app/sitemap.ts</code>
                        </p>
                        <p className="text-sm">
                            Dynamically generated sitemap for search engines to discover all pages.
                        </p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Structured Data</CardTitle>
                    <CardDescription>
                        JSON-LD for rich search results
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm">
                        Marketing pages should include structured data (JSON-LD) for enhanced search results.
                        This helps search engines understand your content better.
                    </p>
                    <div className="bg-muted p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Example Schema:</h4>
                        <pre className="text-sm overflow-x-auto">
{`{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Arya Stay",
  "description": "Luxury Living, Anywhere You Go",
  "url": "https://aryastay.com"
}`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Image Optimization</CardTitle>
                    <CardDescription>
                        SEO-friendly images
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold mb-2">Best Practices:</h3>
                        <ul className="space-y-2 ml-4 list-disc">
                            <li>Always include descriptive alt text</li>
                            <li>Use next/image for automatic optimization</li>
                            <li>Provide appropriate image dimensions</li>
                            <li>Use WebP format when possible</li>
                            <li>Lazy load images below the fold</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Semantic HTML</CardTitle>
                    <CardDescription>
                        Proper heading hierarchy
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Alert>
                        <InfoIcon />
                        <AlertTitle>Important Rule</AlertTitle>
                        <AlertDescription>
                            Only one H1 per page. Use H2-H6 for subheadings in proper hierarchy.
                        </AlertDescription>
                    </Alert>
                    <div>
                        <h3 className="font-semibold mb-2">Heading Structure:</h3>
                        <ul className="space-y-2 ml-4 list-disc">
                            <li>H1: Page title (once per page)</li>
                            <li>H2: Main sections</li>
                            <li>H3: Subsections</li>
                            <li>H4-H6: Further subdivisions</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Performance Metrics</CardTitle>
                    <CardDescription>
                        SEO-related performance targets
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold mb-2">Target Metrics:</h3>
                        <ul className="space-y-2 ml-4">
                            <li className="flex items-center gap-2">
                                <CheckCircleIcon className="size-4 text-green-600" />
                                <span><strong>Lighthouse Score:</strong> ≥ 90</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircleIcon className="size-4 text-green-600" />
                                <span><strong>LCP:</strong> &lt; 2.5s</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircleIcon className="size-4 text-green-600" />
                                <span><strong>TTFB:</strong> &lt; 500ms</span>
                            </li>
                        </ul>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
