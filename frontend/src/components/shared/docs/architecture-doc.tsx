import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function ArchitectureDoc() {
    return (
        <div className="max-w-4xl space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Project Architecture</CardTitle>
                    <CardDescription>
                        Next.js App Router with TypeScript
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>
                        This project follows a component-driven architecture with clear separation of concerns.
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Folder Structure</CardTitle>
                </CardHeader>
                <CardContent>
                    <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
{`src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── error.tsx          # Error boundary
│   ├── not-found.tsx      # 404 page
│   ├── robots.ts          # Robots.txt
│   └── sitemap.ts         # Sitemap.xml
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── shared/            # Reusable components
│   ├── forms/             # Form components
│   └── layouts/           # Layout components
├── lib/                   # Utility functions
│   ├── utils.ts           # General utilities
│   ├── seo.ts             # SEO helper
│   ├── env.ts             # Environment validation
│   └── api-client.ts      # API client
├── services/              # Business logic
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript types
└── data/                  # Static data/JSON`}
                    </pre>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Design Principles</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <ul className="space-y-2 ml-4 list-disc">
                        <li>Component-first architecture</li>
                        <li>SOLID principles</li>
                        <li>DRY (Don&apos;t Repeat Yourself)</li>
                        <li>Separation of concerns</li>
                        <li>Type safety with TypeScript</li>
                        <li>Server Components by default</li>
                    </ul>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Data Flow</CardTitle>
                </CardHeader>
                <CardContent>
                    <pre className="bg-muted p-4 rounded-lg text-sm">
{`UI Components
    ↓
Custom Hooks
    ↓
Services Layer
    ↓
API Client
    ↓
Backend API`}
                    </pre>
                </CardContent>
            </Card>
        </div>
    );
}
