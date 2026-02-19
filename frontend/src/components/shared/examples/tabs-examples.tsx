import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ExampleSection } from '../example-section';

export function TabsExamples() {
    return (
        <>
            <ExampleSection title="Basic Tabs">
                <Tabs defaultValue="tab1" className="w-full">
                    <TabsList>
                        <TabsTrigger value="tab1">Tab One</TabsTrigger>
                        <TabsTrigger value="tab2">Tab Two</TabsTrigger>
                        <TabsTrigger value="tab3">Tab Three</TabsTrigger>
                    </TabsList>
                    <TabsContent value="tab1">
                        <Card>
                            <CardHeader>
                                <CardTitle>Tab One Content</CardTitle>
                                <CardDescription>Content for the first tab</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p>This is the content of tab one.</p>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="tab2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Tab Two Content</CardTitle>
                                <CardDescription>Content for the second tab</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p>This is the content of tab two.</p>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="tab3">
                        <Card>
                            <CardHeader>
                                <CardTitle>Tab Three Content</CardTitle>
                                <CardDescription>Content for the third tab</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p>This is the content of tab three.</p>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </ExampleSection>
        </>
    );
}
