import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircleIcon } from 'lucide-react';

export function PerformanceDoc() {
    return (
        <div className="max-w-4xl space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Performance Budget</CardTitle>
                    <CardDescription>
                        Target metrics for optimal performance
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <ul className="space-y-2 ml-4">
                        <li className="flex items-center gap-2">
                            <CheckCircleIcon className="size-4 text-green-600" />
                            <span><strong>Lighthouse Score:</strong> ≥ 90</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircleIcon className="size-4 text-green-600" />
                            <span><strong>LCP (Largest Contentful Paint):</strong> &lt; 2.5s</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircleIcon className="size-4 text-green-600" />
                            <span><strong>TTFB (Time to First Byte):</strong> &lt; 500ms</span>
                        </li>
                    </ul>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Image Optimization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <ul className="space-y-2 ml-4 list-disc">
                        <li>Always use next/image for automatic optimization</li>
                        <li>Provide width and height to prevent layout shift</li>
                        <li>Use priority prop for above-the-fold images</li>
                        <li>Lazy load images below the fold</li>
                        <li>Use WebP format when possible</li>
                    </ul>
                    <div className="bg-muted p-4 rounded-lg mt-4">
                        <pre className="text-sm overflow-x-auto">
{`import Image from 'next/image';

<Image
  src="/hero.jpg"
  alt="Hero image"
  width={1200}
  height={600}
  priority
/>`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Font Optimization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>Use next/font for automatic font optimization:</p>
                    <div className="bg-muted p-4 rounded-lg">
                        <pre className="text-sm overflow-x-auto">
{`import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

<body className={inter.className}>`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Code Splitting</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>Use dynamic imports for heavy components:</p>
                    <div className="bg-muted p-4 rounded-lg">
                        <pre className="text-sm overflow-x-auto">
{`import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(
  () => import('@/components/heavy-component'),
  { loading: () => <p>Loading...</p> }
);`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Server Components</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>
                        Use Server Components by default. Only use Client Components when you need interactivity,
                        browser APIs, or React hooks.
                    </p>
                    <ul className="space-y-2 ml-4 list-disc mt-4">
                        <li>Server Components reduce JavaScript bundle size</li>
                        <li>Faster initial page load</li>
                        <li>Better SEO</li>
                        <li>Direct database access</li>
                    </ul>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Bundle Size Monitoring</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>
                        Bundle size is monitored in CI. Keep an eye on the build output to ensure bundles stay small.
                    </p>
                    <div className="bg-muted p-4 rounded-lg">
                        <pre className="text-sm overflow-x-auto">
{`Route (app)                Size  First Load JS
┌ ○ /                    5.4 kB         134 kB
├ ○ /components         59.1 kB         188 kB`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Avoid Unnecessary Re-renders</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <ul className="space-y-2 ml-4 list-disc">
                        <li>Use React.memo for expensive components</li>
                        <li>Use useMemo for expensive calculations</li>
                        <li>Use useCallback for stable function references</li>
                        <li>Avoid inline object/array creation in props</li>
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
