type ExampleSectionProps = {
    title: string;
    description?: string;
    children: React.ReactNode;
};

export function ExampleSection({ title, description, children }: ExampleSectionProps) {
    return (
        <div className="space-y-4">
            <div>
                <h2 className="text-xl font-semibold">{title}</h2>
                {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
            </div>
            <div className="p-6 border rounded-lg bg-card">{children}</div>
        </div>
    );
}
