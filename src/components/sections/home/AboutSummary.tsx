'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { IMG } from '@/constants/images';

const credentials = [
  '35+ Years Experience',
  '55,000+ Happy Clients',
  'Most Trusted in Bangalore',
  'Ancient Vedic Methods',
];

export default function AboutSummary() {
  return (
    <section className="bg-site-bg py-16 md:py-24">
      <div className="max-w-container mx-auto px-6 grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-accent" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src={IMG.templePortrait}
              alt="Pandit Sri Vishwanath Guruji standing outside a temple"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="text-xs uppercase tracking-[0.2em] font-semibold text-accent mb-2">
            Welcome to Sri Panchamukhi Astro Centre
          </div>
          <h1 className="font-display text-3xl md:text-4xl text-primary font-bold leading-tight">
            Trusted Astrologer in Bangalore – Pandit Sri Vishwanath Guruji
          </h1>
          <div className="w-10 h-[3px] bg-accent mt-4 mb-6" />
          <div className="space-y-4 text-site-text-muted leading-relaxed mb-6">
            <p>Finding the right direction in life can sometimes be challenging. Questions about marriage, relationships, career, business, family and personal growth may leave you searching for clarity. Pandit Sri Vishwanath Guruji offers traditional Vedic astrology guidance to help individuals understand their horoscope and explore possible paths forward.</p>
            <p>If you are looking for an experienced astrologer in Bangalore, Guruji provides personalised consultations based on individual birth details, astrological charts and traditional astrology principles. The aim is to understand your concerns and offer guidance that is relevant to your circumstances.</p>
          </div>
          <Link href="/about" className="text-accent font-semibold hover:text-primary transition-colors">
            Read Full Story →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
