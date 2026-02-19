import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangleIcon } from 'lucide-react';

export function EnvironmentSetupDoc() {
    return (
        <div className="max-w-4xl space-y-8">
            <Alert variant="destructive">
                <AlertTriangleIcon />
                <AlertTitle>Security Warning</AlertTitle>
                <AlertDescription>
                    Never commit .env files to version control. All environment files are gitignored.
                </AlertDescription>
            </Alert>

            <Card>
                <CardHeader>
                    <CardTitle>Environment Files</CardTitle>
                    <CardDescription>
                        Configuration for different environments
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <ul className="space-y-2 ml-4 list-disc">
                        <li><code className="bg-muted px-2 py-1 rounded">.env.local</code> - Local development</li>
                        <li><code className="bg-muted px-2 py-1 rounded">.env.development</code> - Development environment</li>
                        <li><code className="bg-muted px-2 py-1 rounded">.env.staging</code> - Staging environment</li>
                        <li><code className="bg-muted px-2 py-1 rounded">.env.production</code> - Production environment</li>
                    </ul>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Environment Variables</CardTitle>
                    <CardDescription>
                        Required configuration
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="bg-muted p-4 rounded-lg">
                        <pre className="text-sm overflow-x-auto">
{`# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:4000/api

# Environment
NODE_ENV=development`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Environment Validation</CardTitle>
                    <CardDescription>
                        Runtime validation with Zod
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>
                        All environment variables are validated at runtime using Zod in{' '}
                        <code className="bg-muted px-2 py-1 rounded">lib/env.ts</code>
                    </p>
                    <Alert>
                        <AlertTriangleIcon />
                        <AlertTitle>Validation Failure</AlertTitle>
                        <AlertDescription>
                            The application will crash if environment validation fails. This is intentional to prevent
                            running with invalid configuration.
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Public vs Private Variables</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold mb-2">Public Variables (Client-side)</h3>
                        <p className="text-sm mb-2">
                            Must be prefixed with <code className="bg-muted px-2 py-1 rounded">NEXT_PUBLIC_</code>
                        </p>
                        <p className="text-sm text-muted-foreground">
                            These are exposed to the browser and should not contain secrets.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">Private Variables (Server-side)</h3>
                        <p className="text-sm mb-2">
                            No prefix required
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Only available on the server. Use for API keys, database URLs, etc.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
