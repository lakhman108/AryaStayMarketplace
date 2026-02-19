import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function ApiIntegrationDoc() {
    return (
        <div className="max-w-4xl space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>API Client</CardTitle>
                    <CardDescription>
                        Centralized API communication
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>
                        All API calls go through the API client located at{' '}
                        <code className="bg-muted px-2 py-1 rounded">lib/api-client.ts</code>
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>API Client Usage</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="bg-muted p-4 rounded-lg">
                        <pre className="text-sm overflow-x-auto">
{`import { apiClient } from '@/lib/api-client';

// GET request
const response = await apiClient.get('/properties');

// POST request
const response = await apiClient.post('/bookings', {
  propertyId: '123',
  checkIn: '2024-03-15',
  checkOut: '2024-03-20',
});

// PUT request
const response = await apiClient.put('/profile', userData);

// DELETE request
const response = await apiClient.delete('/bookings/123');`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Response Format</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>All API responses follow a standard format:</p>
                    <div className="bg-muted p-4 rounded-lg">
                        <pre className="text-sm overflow-x-auto">
{`{
  success: boolean,
  data?: T,
  error?: string
}`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Data Flow</CardTitle>
                </CardHeader>
                <CardContent>
                    <pre className="bg-muted p-4 rounded-lg text-sm">
{`Components
    ↓
Custom Hooks
    ↓
Services
    ↓
API Client
    ↓
Backend API`}
                    </pre>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Error Handling</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>The API client automatically handles errors and returns a consistent format:</p>
                    <div className="bg-muted p-4 rounded-lg">
                        <pre className="text-sm overflow-x-auto">
{`const response = await apiClient.get('/properties');

if (!response.success) {
  // Handle error
  console.error(response.error);
  return;
}

// Use data
const properties = response.data;`}
                        </pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Authentication</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>
                        Authentication uses HttpOnly cookies for security. The API client automatically includes
                        credentials in requests.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
