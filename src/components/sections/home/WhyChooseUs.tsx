'use client';

import Image from 'next/image';
import SectionHeader from '@/components/ui/SectionHeader';
import { IMG } from '@/constants/images';

export default function WhyChooseUs() {
  return (
    <section className="bg-site-bg py-16 md:py-24">
      <div className="max-w-container mx-auto px-6 grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
        <div>
          <SectionHeader
            align="left"
            title="Why Consult Pandit Sri Vishwanath Guruji?"
            subtitle="Choosing an astrologer is a personal decision. It is important to find someone who listens carefully, understands your concerns and explains astrological observations clearly."
          />
          <div className="text-site-text-muted leading-relaxed">
            <p>Pandit Sri Vishwanath Guruji aims to provide:</p>
            <ul className="mt-4 space-y-3">
              <li><strong className="text-primary">Individual Attention:</strong> Consultations focused on understanding your personal questions and circumstances.</li>
              <li><strong className="text-primary">Traditional Astrology Knowledge:</strong> Guidance based on Vedic astrology concepts and horoscope interpretation.</li>
              <li><strong className="text-primary">Clear Explanations:</strong> Astrological observations explained in an understandable manner.</li>
              <li><strong className="text-primary">Guidance for Different Life Concerns:</strong> Consultations covering marriage, career, business, family and other personal matters.</li>
              <li><strong className="text-primary">Personalised Approach:</strong> Guidance based on individual birth details rather than general predictions.</li>
            </ul>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primary/30" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src={IMG.homeWhyChoose}
              alt="online astrology consultation — vedic astrology expert Vishwanath Guruji"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
