import Image from "next/image";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Welcome to Arya Stay",
  description: "Experience luxury living in our handpicked villas and residences.",
});

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background font-sans text-foreground">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start shadow-xl rounded-2xl my-8">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left pt-12">
          <h1 className="max-w-xs text-4xl font-bold leading-10 tracking-tight text-brand-primary">
            Arya Stay <br />
            <span className="text-2xl font-semibold text-brand-secondary">Luxury Living, Anywhere You Go</span>
          </h1>
          <p className="max-w-md text-lg leading-8 text-muted-foreground">
            We curate premium villas, bungalows, and residences tailored for everything from weekend escapes to destination weddings.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row pb-12">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-8 text-white transition-all hover:bg-brand-primary/90 md:w-auto shadow-md"
            href="#"
          >
            Explore Villas
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-lg border border-brand-primary/20 px-8 text-brand-primary transition-all hover:bg-brand-cream md:w-auto"
            href="#"
          >
            Our Services
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-lg border border-muted px-8 text-foreground transition-all hover:bg-muted md:w-auto"
            href="/components"
          >
            UI Components
          </a>
        </div>
        <footer className="w-full pt-8 border-t border-brand-cream/50 text-sm text-muted-foreground flex justify-between">
          <span>&copy; 2026 Arya Stay</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-secondary">Privacy</a>
            <a href="#" className="hover:text-brand-secondary">Terms</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
