import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ExampleSection } from '../example-section';

export function AvatarExamples() {
    return (
        <>
            <ExampleSection title="Basic Avatar">
                <div className="flex gap-4">
                    <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" alt="User" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <Avatar>
                        <AvatarFallback>AB</AvatarFallback>
                    </Avatar>
                </div>
            </ExampleSection>

            <ExampleSection title="Sizes">
                <div className="flex items-center gap-4">
                    <Avatar size="sm">
                        <AvatarFallback>SM</AvatarFallback>
                    </Avatar>
                    <Avatar size="default">
                        <AvatarFallback>MD</AvatarFallback>
                    </Avatar>
                    <Avatar size="lg">
                        <AvatarFallback>LG</AvatarFallback>
                    </Avatar>
                </div>
            </ExampleSection>
        </>
    );
}
