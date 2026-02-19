import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function ErrorHandlingDoc() {
    return (
        <div className="max-w-4xl space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Error Boundaries</CardTitle>
                    <CardDescription>
                        App Router error handling
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>
                        Error boundaries are mandatory in the App Router. They catch errors and display user-friendly
                        messages.
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Error Pages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <ul className="space-y-2 ml-4 list-disc">
                        <li>
                            <code className="bg-muted px-2 py-1 rounded">app/error.tsx</code> - Global error boundary
                        </li>
                        <li>
                            <code className="bg-muted px-2 py-1 rounded">app/not-found.tsx</code> - 404 page
                        </li>
                    </ul>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Error Response Format</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>All API errors follow a standard format:</p>
                    <div className="bg-muted p-4 rounded-lg">
                        <pre className="text-sm overflow-x-auto">
{`{
  success: false,
  error: "User-friendly error message"
}`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Error Logging</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>
                        Errors are logged in development but not in production. Future integration with error
                        monitoring services like Sentry is recommended.
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>User-Friendly Messages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>Never expose raw error messages to users. Always provide clear, actionable feedback.</p>
                    <div className="bg-muted p-4 rounded-lg">
                        <pre className="text-sm overflow-x-auto">
{`// Bad
throw new Error('Database connection failed');

// Good
return {
  success: false,
  error: 'Unable to process your request. Please try again later.'
};`}
                        </pre>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
