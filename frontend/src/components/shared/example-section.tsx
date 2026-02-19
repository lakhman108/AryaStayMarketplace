type ExampleSectionProps = {
    title: string;
    children: React.ReactNode;
};

export function ExampleSection({ title, children }: ExampleSectionProps) {
    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">{title}</h2>
            <div className="p-6 border rounded-lg bg-card">{children}</div>
        </div>
    );
}
