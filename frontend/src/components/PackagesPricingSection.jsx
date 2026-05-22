import { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const CheckIcon = Icons['Check'] || Icons['HelpCircle'];
const ZapIcon = Icons['Zap'] || Icons['HelpCircle'];
const StarIcon = Icons['Star'] || Icons['HelpCircle'];
const CrownIcon = Icons['Crown'] || Icons['HelpCircle'];

const PACKAGES = [
  {
    id: 'basic',
    name: 'BASIC SHINE',
    price: '₹999',
    tagline: 'Essential Care',
    icon: 'Zap',
    featured: false,
    features: [
      'Exterior Hand Wash',
      'Wheel & Tire Cleaning',
      'Window Glass Polish',
      'Interior Vacuum',
      'Air Freshener',
    ],
  },
  {
    id: 'premium',
    name: 'PREMIUM DETAIL',
    price: '₹2499',
    tagline: 'Signature Excellence',
    icon: 'Star',
    featured: true,
    features: [
      'Full Exterior Detail',
      'Clay Bar Treatment',
      'Paint Decontamination',
      'Interior Deep Clean',
      'Leather Conditioning',
      'Engine Bay Cleaning',
      '3-Month Paint Sealant',
    ],
  },
  {
    id: 'ultimate',
    name: 'ULTIMATE LUXURY',
    price: '₹4999',
    tagline: 'Apex Perfection',
    icon: 'Crown',
    featured: false,
    features: [
      'Full Ceramic Coating',
      'Paint Correction & Polishing',
      'Ozone Odor Elimination',
      'Headlight Restoration',
      'Full Interior Detailing',
      'Nano Hydrophobic Seal',
      'Priority Scheduling',
      '12-Month Warranty',
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

function PackagesPricingSection() {
  const [hoveredId, setHoveredId] = useState(null);

  const handleBooking = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="packages"
      className="relative w-full bg-black overflow-hidden py-24 px-4 md:px-8 lg:px-16"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0800] to-black opacity-90" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[2px] bg-[#ffc000] opacity-30" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[2px] bg-[#ffc000] opacity-20" />
        <div className="absolute top-1/3 left-0 w-64 h-64 rounded-full bg-[#ffc000] opacity-[0.03] blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-[#ffc000] opacity-[0.04] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={headingVariants}
        >
          <p
            data-imagine-id="packagespricing-section-label"
            className="text-[#ffc000] text-xs font-bold tracking-[0.35em] uppercase mb-4 font-oswald"
          >
            Choose Your Package
          </p>
          <h2
            data-imagine-id="packagespricing-section-heading"
            className="text-white text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-widest leading-none font-oswald"
          >
            DETAILING
            <span className="text-[#ffc000]"> PACKAGES</span>
          </h2>
          <div className="mt-5 mx-auto w-16 h-[3px] bg-[#ffc000]" />
          <p
            data-imagine-id="packagespricing-section-subheading"
            className="mt-6 text-zinc-400 text-sm md:text-base tracking-widest uppercase font-light max-w-lg mx-auto"
          >
            Professional care for every standard. Select your level of excellence.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-px"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={containerVariants}
        >
          {PACKAGES.map((pkg) => {
            const IconComp = Icons[pkg?.icon] || Icons['HelpCircle'];
            const isHovered = hoveredId === pkg?.id;
            const isFeatured = pkg?.featured;

            return (
              <motion.div
                key={pkg?.id}
                variants={cardVariants}
                onMouseEnter={() => setHoveredId(pkg?.id)}
                onMouseLeave={() => setHoveredId(null)}
                animate={
                  isFeatured
                    ? {
                        boxShadow: isHovered
                          ? '0 0 48px 8px rgba(255,192,0,0.32), 0 0 0 3px #ffc000'
                          : '0 0 28px 4px rgba(255,192,0,0.18), 0 0 0 3px #ffc000',
                      }
                    : {
                        boxShadow: isHovered
                          ? '0 0 24px 4px rgba(255,192,0,0.14), 0 0 0 1px #ffc00055'
                          : '0 0 0 0 transparent, 0 0 0 1px #2a2a2a',
                      }
                }
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={[
                  'relative flex flex-col bg-[#0c0c0c] cursor-pointer select-none',
                  isFeatured
                    ? 'border-[3px] border-[#ffc000] z-10 md:-mt-4 md:-mb-4'
                    : 'border border-[#2a2a2a]',
                ].join(' ')}
              >
                {isFeatured && (
                  <div className="absolute -top-px left-0 right-0 h-[3px] bg-[#ffc000]" />
                )}

                {isFeatured && (
                  <div className="bg-[#ffc000] text-black text-[10px] font-black uppercase tracking-[0.3em] text-center py-2 px-4 font-oswald">
                    <span data-imagine-id="packagespricing-featured-badge">Most Popular</span>
                  </div>
                )}

                <div className="p-8 md:p-10 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={[
                        'p-2 border',
                        isFeatured
                          ? 'border-[#ffc000] bg-[#ffc000]/10'
                          : 'border-zinc-700 bg-zinc-900',
                      ].join(' ')}
                    >
                      <IconComp
                        size={20}
                        className={isFeatured ? 'text-[#ffc000]' : 'text-zinc-400'}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p
                        data-imagine-id={`packagespricing-pkg-${pkg?.id}-tagline`}
                        className="text-zinc-500 text-[10px] uppercase tracking-[0.25em] font-medium"
                      >
                        {pkg?.tagline}
                      </p>
                      <h3
                        data-imagine-id={`packagespricing-pkg-${pkg?.id}-name`}
                        className={[
                          'text-lg font-black uppercase tracking-widest font-oswald leading-tight',
                          isFeatured ? 'text-[#ffc000]' : 'text-white',
                        ].join(' ')}
                      >
                        {pkg?.name}
                      </h3>
                    </div>
                  </div>

                  <div className="mb-8">
                    <span
                      data-imagine-id={`packagespricing-pkg-${pkg?.id}-price`}
                      className={[
                        'text-5xl md:text-6xl font-black tracking-tight font-oswald leading-none',
                        isFeatured ? 'text-[#ffc000]' : 'text-white',
                      ].join(' ')}
                    >
                      {pkg?.price}
                    </span>
                    <span
                      data-imagine-id={`packagespricing-pkg-${pkg?.id}-period`}
                      className="text-zinc-600 text-xs uppercase tracking-widest ml-2"
                    >
                      / session
                    </span>
                    <div className="mt-3 w-8 h-[2px] bg-[#ffc000] opacity-50" />
                  </div>

                  <ul className="flex-1 space-y-3 mb-10">
                    {pkg?.features?.map((feature, idx) => (
                      <li
                        key={idx}
                        data-imagine-id={`packagespricing-pkg-${pkg?.id}-feature-${idx}`}
                        className="flex items-start gap-3"
                      >
                        <CheckIcon
                          size={14}
                          className="text-[#ffc000] mt-[3px] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-zinc-300 text-sm tracking-wide leading-snug">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    data-imagine-id={`packagespricing-pkg-${pkg?.id}-cta`}
                    onClick={handleBooking}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className={[
                      'w-full py-4 px-8 text-sm font-black uppercase tracking-[0.3em] font-oswald transition-all duration-200',
                      isFeatured
                        ? 'bg-[#ffc000] text-black hover:bg-[#e6ac00]'
                        : 'bg-transparent border border-[#ffc000] text-[#ffc000] hover:bg-[#ffc000] hover:text-black',
                    ].join(' ')}
                    aria-label={`Book ${pkg?.name} package`}
                  >
                    Book Now
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.p
          data-imagine-id="packagespricing-footer-note"
          className="text-center text-zinc-600 text-xs uppercase tracking-widest mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          All packages include complimentary vehicle inspection &mdash; Jind, Haryana
        </motion.p>
      </div>
    </section>
  );
}

export default PackagesPricingSection;
