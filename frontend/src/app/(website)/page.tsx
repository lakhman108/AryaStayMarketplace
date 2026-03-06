import { constructMetadata } from '@/lib/seo';

export const metadata = constructMetadata({
  title: 'Home',
  description: 'Arya Stay - Luxury Living, Anywhere You Go.',
});

export default function WebsitePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-off-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-brand-primary">
          Arya Stay Website
        </h1>
        <p className="mt-4 text-muted-foreground">
          Coming soon...
        </p>
      </div>
    </div>
  );
}
