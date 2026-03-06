'use client';

import { useAllHealth } from '@/hooks/use-health-check';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RefreshCw, CheckCircle2, XCircle } from 'lucide-react';

export default function HealthCheckPage() {
    const { data, isLoading, error, refetch, isFetching } = useAllHealth();

    const getStatusBadge = (status: 'healthy' | 'unhealthy') => {
        if (status === 'healthy') {
            return (
                <Badge className="bg-green-500 hover:bg-green-600">
                    <CheckCircle2 className="mr-1 h-3 w-3" />
                    Healthy
                </Badge>
            );
        }
        return (
            <Badge variant="destructive">
                <XCircle className="mr-1 h-3 w-3" />
                Unhealthy
            </Badge>
        );
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold text-brand-primary">
                        API Health Check
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                        Monitor the status of backend services
                    </p>
                </div>
                <Button
                    onClick={() => refetch()}
                    disabled={isFetching}
                    variant="outline"
                >
                    <RefreshCw className={`mr-2 h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
                    Refresh
                </Button>
            </div>

            {isLoading && (
                <div className="text-center py-12">
                    <RefreshCw className="mx-auto h-8 w-8 animate-spin text-brand-secondary" />
                    <p className="mt-4 text-muted-foreground">Checking API health...</p>
                </div>
            )}

            {error && (
                <Card className="border-destructive">
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-2 text-destructive">
                            <XCircle className="h-5 w-5" />
                            <p className="font-medium">Failed to check API health</p>
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">
                            {error instanceof Error ? error.message : 'Unknown error'}
                        </p>
                    </CardContent>
                </Card>
            )}

            {data && (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {/* Overall Status */}
                    <Card className="border-2">
                        <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                                Overall Status
                                {getStatusBadge(data.overall)}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                All services are {data.overall === 'healthy' ? 'operational' : 'experiencing issues'}
                            </p>
                        </CardContent>
                    </Card>

                    {/* GraphQL API */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                                GraphQL API
                                {getStatusBadge(data.graphql.status)}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div>
                                <p className="text-sm font-medium">Status</p>
                                <p className="text-sm text-muted-foreground">
                                    {data.graphql.message}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm font-medium">Last Check</p>
                                <p className="text-sm text-muted-foreground">
                                    {new Date(data.graphql.timestamp).toLocaleString()}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* REST API */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                                REST API
                                {getStatusBadge(data.rest.status)}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div>
                                <p className="text-sm font-medium">Status</p>
                                <p className="text-sm text-muted-foreground">
                                    {data.rest.message}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm font-medium">Last Check</p>
                                <p className="text-sm text-muted-foreground">
                                    {new Date(data.rest.timestamp).toLocaleString()}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* API Endpoints Info */}
            <Card className="mt-6">
                <CardHeader>
                    <CardTitle>API Endpoints</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <div>
                        <p className="text-sm font-medium">GraphQL Endpoint</p>
                        <code className="text-sm text-muted-foreground">
                            {process.env.NEXT_PUBLIC_GRAPHQL_URL || 'http://localhost:4000/graphql'}
                        </code>
                    </div>
                    <div>
                        <p className="text-sm font-medium">REST API Base URL</p>
                        <code className="text-sm text-muted-foreground">
                            {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}
                        </code>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
