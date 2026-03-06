import Image from 'next/image';
import { constructMetadata } from '@/lib/seo';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = constructMetadata({
  title: 'About Us & Services | Arya Stay',
  description:
    'Experience luxury living in our handpicked villas and residences. Discover the essence of Arya Stay.',
});

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-off-white text-brand-primary">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full border-b border-brand-cream/50 bg-white backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-6">
          <Image
            src="/logo-brown.svg"
            alt="Arya Stay logo"
            width={160}
            height={50}
            priority
            className="h-10 w-auto"
          />
          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#about"
              className="text-sm font-semibold tracking-wide hover:text-brand-secondary transition-colors"
            >
              ABOUT US
            </a>
            <a
              href="#services"
              className="text-sm font-semibold tracking-wide hover:text-brand-secondary transition-colors"
            >
              OUR SERVICES
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center overflow-hidden py-24 text-center">
          <div className="container px-6 relative z-10">
            <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl mb-6">
              Luxury Living, <br />
              <span className="text-brand-secondary">Anywhere You Go.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl leading-relaxed text-muted-foreground/80 font-medium">
              At Arya Stay, we create more than just a place to stay – we create
              unforgettable experiences shaped by elegance, comfort, and care.
            </p>
          </div>
          {/* Subtle decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-secondary/5 rounded-full blur-3xl -z-10" />
        </section>

        {/* About Us Section */}
        <section id="about" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid gap-16 md:grid-cols-2 items-center">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-secondary mb-4">
                  About Arya Stay
                </h2>
                <h3 className="text-4xl font-bold mb-8 leading-tight">
                  Where luxury feels personal.
                </h3>
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    Born from a passion for refined hospitality, we curate
                    premium villas, bungalows, and residences tailored for
                    everything from weekend escapes to destination weddings.
                  </p>
                  <p>
                    With personalized service and luxury at our core, we deliver
                    stays that are seamless and soulful.
                  </p>
                </div>
              </div>
              <div className="bg-brand-cream/30 rounded-3xl p-8 md:p-12 border border-brand-cream/50 h-full flex flex-col justify-center">
                <h4 className="text-2xl font-bold mb-6 text-brand-primary">Our Vision & Mission</h4>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className="mt-1 h-2 w-2 rounded-full bg-brand-secondary flex-shrink-0" />
                    <p className="font-medium">To offer premium, fully furnished properties that feel like home — wherever you are in the world.</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="mt-1 h-2 w-2 rounded-full bg-brand-secondary flex-shrink-0" />
                    <p className="font-medium">To provide property owners with professional, world-class management solutions.</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="mt-1 h-2 w-2 rounded-full bg-brand-secondary flex-shrink-0" />
                    <p className="font-medium">To create extraordinary guest experiences through unmatched comfort and reliability.</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Our Services Section */}
        <section id="services" className="py-24 bg-brand-off-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-secondary mb-4">
                Our Services
              </h2>
              <h3 className="text-4xl font-bold leading-tight">Curated Hospitality Solutions</h3>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'Premium Curation',
                  description: 'Handpicked villas and bungalows for the most discerning travelers.',
                  icon: '🏠'
                },
                {
                  title: 'Management',
                  description: 'Professional, world-class solutions for property owners.',
                  icon: '⭐'
                },
                {
                  title: 'Event Hosting',
                  description: 'Stunning spaces for weddings, celebrations, and corporate events.',
                  icon: '🥂'
                },
                {
                  title: 'Long-term Stays',
                  description: 'Tailored relocations and long-term stays with all the comforts of home.',
                  icon: '🗝️'
                },
                {
                  title: 'Concierge',
                  description: 'Personalized services to ensure your stay is seamless and soulsatisfying.',
                  icon: '✨'
                }
              ].map((service) => (
                <Card key={service.title} className="border-brand-cream/50 bg-white transition-all duration-500 ease-in-out hover:shadow-xl hover:-translate-y-1">
                  <CardContent className="p-8">
                    <div className="text-4xl mb-6">{service.icon}</div>
                    <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-primary py-16 text-brand-off-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <Image
              src="/logo.svg"
              alt="Arya Stay logo"
              width={140}
              height={40}
              className="brightness-0 invert opacity-80"
            />
            <p className="text-sm opacity-60">
              © 2026 Arya Stay. Luxury Living, Anywhere You Go.
            </p>
            <div className="flex gap-6">
              <a href="/website" className="text-sm font-medium hover:text-brand-secondary transition-colors underline decoration-brand-secondary/30">
                Website
              </a>
              <a href="/health" className="text-sm font-medium hover:text-brand-secondary transition-colors underline decoration-brand-secondary/30">
                Health API
              </a>
              <a href="/components" className="text-sm font-medium hover:text-brand-secondary transition-colors underline decoration-brand-secondary/30">
                Components Explorer
              </a>
              <a href="#" className="text-sm font-medium hover:underline opacity-60">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
