import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExampleSection } from '../example-section';

export function CardExamples() {
    return (
        <>
            <ExampleSection title="Basic Card">
                <Card className="max-w-md">
                    <CardHeader>
                        <CardTitle>Card Title</CardTitle>
                        <CardDescription>Card description goes here</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>This is the card content area where you can place any content.</p>
                    </CardContent>
                    <CardFooter>
                        <Button>Action</Button>
                    </CardFooter>
                </Card>
            </ExampleSection>

            <ExampleSection title="Multiple Cards">
                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Feature One</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>Description of feature one</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Feature Two</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>Description of feature two</p>
                        </CardContent>
                    </Card>
                </div>
            </ExampleSection>
        </>
    );
}
