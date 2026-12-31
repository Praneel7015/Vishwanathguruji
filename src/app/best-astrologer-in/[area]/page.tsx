import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Phone, MapPin, Clock } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import MarkdownContent from '@/components/ui/MarkdownContent';
import Button from '@/components/ui/Button';
import DividerOrnament from '@/components/ui/DividerOrnament';
import { SERVICE_AREAS, getAreaBySlug } from '@/constants/areas';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { getAreaContent } from '@/lib/area-content';
import { buildMetadata } from '@/lib/metadata';
import {
  breadcrumbSchema,
  faqSchema,
  jsonLd,
  localBusinessSchema,
} from '@/lib/seo';

interface PageProps {
  params: Promise<{ area: string }>;
}

export function generateStaticParams() {
  return SERVICE_AREAS.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { area } = await params;
  const a = getAreaBySlug(area);
  if (!a) return { title: 'Area not found' };

  const { title, description } = getAreaContent(a.slug);

  return buildMetadata({
    title,
    description,
    path: `/best-astrologer-in/${a.slug}`,
    keywords: [
      `best astrologer in ${a.name}`,
      `top astrologer in ${a.name}`,
      `famous astrologer in ${a.name}`,
      `astrologer near ${a.name}`,
      `vedic astrologer ${a.name}`,
      `vashikaran specialist ${a.name}`,
      `black magic removal ${a.name}`,
      `vastu consultant ${a.name}`,
      `pandit in ${a.name}`,
      `astrology consultation ${a.name}`,
    ],
  });
}

export default async function AreaPage({ params }: PageProps) {
  const { area } = await params;
  const a = getAreaBySlug(area);
  if (!a) notFound();

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Areas We Serve', href: '/best-astrologer-in' },
    { label: a.name, href: `/best-astrologer-in/${a.slug}` },
  ];

  // Per-area LocalBusiness — same business, but `areaServed` narrowed to the
  // specific neighbourhood for stronger local-search signals.
  const localSchema = {
    ...localBusinessSchema(),
    '@id': `${SITE_CONFIG.siteUrl}/best-astrologer-in/${a.slug}#localbusiness`,
    name: `${SITE_CONFIG.name} — Best Astrologer in ${a.name}`,
    areaServed: [
      {
        '@type': 'Place',
        name: `${a.name}, ${a.city}`,
        ...(a.geo && {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: a.geo.latitude,
            longitude: a.geo.longitude,
          },
        }),
      },
    ],
  };

  const { title, content, faqs } = getAreaContent(a.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(localSchema)} />
      {faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))} />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(breadcrumbs))}
      />

      <PageHero title={title} breadcrumb={breadcrumbs} />

      <section className="bg-site-bg py-16 md:py-20">
        <div className="max-w-container mx-auto px-6 grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16">
          <article className="min-w-0">
            <MarkdownContent content={content} />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary">Book Appointment</Button>
              <Button href="/services" variant="outline">View All Services</Button>
            </div>
          </article>

          <aside className="lg:sticky lg:top-32 self-start">
            <div className="bg-primary text-site-white rounded-lg p-6 shadow-lg">
              <div className="text-xs uppercase tracking-[0.2em] font-semibold text-accent-light mb-3">
                Quick Connect
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">
                Astrologer for {a.name}
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <Phone size={16} className="mt-1 shrink-0 text-accent-light" />
                  <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-accent-light">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="mt-1 shrink-0 text-accent-light" />
                  <span className="text-site-white/85">{SITE_CONFIG.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={16} className="mt-1 shrink-0 text-accent-light" />
                  <span className="text-site-white/85">{SITE_CONFIG.hoursShort}</span>
                </li>
              </ul>
              <div className="mt-6 flex flex-col gap-2">
                <Button href="/contact" variant="gold" size="md">
                  Book Appointment
                </Button>
                <Button href={SITE_CONFIG.whatsapp} external variant="ghost" size="md">
                  WhatsApp Guruji
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-site-surface py-12">
        <div className="max-w-container mx-auto px-6">
          <h2 className="text-center font-display text-2xl text-primary font-bold mb-6">
            Other Areas We Serve
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {SERVICE_AREAS.filter((x) => x.slug !== a.slug).map((other) => (
              <Link
                key={other.slug}
                href={`/best-astrologer-in/${other.slug}`}
                className="rounded-full border border-primary/30 bg-site-white px-4 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-site-white transition-colors"
              >
                Astrologer in {other.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DividerOrnament variant="lotus" />
    </>
  );
}
