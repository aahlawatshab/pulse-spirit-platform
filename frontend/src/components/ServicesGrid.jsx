import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const SERVICES = [
  {
    id: 'exterior-detail',
    name: 'EXTERIOR DETAILING',
    description: 'Hand wash, clay bar decontamination, and multi-stage paint refinement for a mirror-like finish.',
    iconName: 'Car',
  },
  {
    id: 'interior-detail',
    name: 'INTERIOR DETAILING',
    description: 'Deep extraction cleaning, leather conditioning, and odor elimination for a factory-fresh cabin.',
    iconName: 'Armchair',
  },
  {
    id: 'ceramic-coating',
    name: 'CERAMIC COATING',
    description: 'Professional-grade nano-ceramic application delivering years of hydrophobic paint protection.',
    iconName: 'Shield',
  },
  {
    id: 'paint-correction',
    name: 'PAINT CORRECTION',
    description: 'Precision machine polishing to eliminate swirl marks, scratches, and oxidation from your finish.',
    iconName: 'Sparkles',
  },
  {
    id: 'ppf',
    name: 'PAINT PROTECTION FILM',
    description: 'Military-grade urethane film installation shielding high-impact zones from road debris and chips.',
    iconName: 'Layers',
  },
  {
    id: 'engine-bay',
    name: 'ENGINE BAY DETAIL',
    description: 'Degreasing, detailing, and protective dressing of the engine bay to showroom specification.',
    iconName: 'Gauge',
  },
  {
    id: 'headlight',
    name: 'HEADLIGHT RESTORATION',
    description: 'UV-oxidized lens sanding, polishing, and sealing to restore full clarity and road safety.',
    iconName: 'Zap',
  },
  {
    id: 'wheel-tire',
    name: 'WHEEL & TYRE CARE',
    description: 'Iron decontamination, brake dust removal, and tyre dressing for an aggressive, clean stance.',
    iconName: 'CircleDot',
  },
  {
    id: 'full-detail',
    name: 'FULL LUXURY DETAIL',
    description: 'The complete Jimmy Auto experience — every surface treated, every detail perfected, no compromise.',
    iconName: 'Crown',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 18,
    },
  },
};

function ServiceCard({ service, index }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  const IconComponent = Icons[service?.iconName] || Icons['HelpCircle'];

  function handleMouseMove(e) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: dy * -10, y: dx * 10 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  }

  function handleMouseEnter() {
    setHovered(true);
  }

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        boxShadow: hovered
          ? '0 0 40px 6px rgba(255, 192, 0, 0.45), 0 0 80px 12px rgba(255, 192, 0, 0.18)'
          : '0 4px 32px 0 rgba(0,0,0,0.7)',
      }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      style={{ perspective: 800, transformStyle: 'preserve-3d' }}
      className="relative bg-[#0a0a0a] flex flex-col p-8 cursor-pointer select-none"
    >
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#ffc000]" />

      <motion.div
        animate={{ color: hovered ? '#ffc000' : '#ffc000' }}
        className="mb-6 w-10 h-10 flex items-center justify-center"
      >
        <IconComponent
          size={36}
          strokeWidth={1.25}
          color={hovered ? '#ffc000' : 'rgba(255,192,0,0.7)'}
        />
      </motion.div>

      <h3
        data-imagine-id={`servicesgrid-card-${index}-name`}
        className="text-white text-base font-bold tracking-[0.18em] uppercase mb-3 font-['Oswald',sans-serif]"
      >
        {service?.name}
      </h3>

      <p
        data-imagine-id={`servicesgrid-card-${index}-desc`}
        className="text-neutral-400 text-sm leading-relaxed tracking-wide font-['Oswald',sans-serif] font-light"
      >
        {service?.description}
      </p>

      <motion.div
        animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ffc000] origin-left"
      />
    </motion.div>
  );
}

function ServicesGrid() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-[#000000] py-24 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[2px] w-12 bg-[#ffc000]" />
            <span
              data-imagine-id="servicesgrid-eyebrow"
              className="text-[#ffc000] text-xs tracking-[0.3em] uppercase font-['Oswald',sans-serif]"
            >
              What We Do
            </span>
          </div>
          <h2
            data-imagine-id="servicesgrid-heading"
            className="text-white text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.08em] uppercase font-['Oswald',sans-serif]"
          >
            OUR SERVICES
          </h2>
          <p
            data-imagine-id="servicesgrid-subheading"
            className="text-neutral-500 text-sm md:text-base mt-4 max-w-xl tracking-wide font-['Oswald',sans-serif] font-light"
          >
            Every service engineered to the same uncompromising standard. Jimmy Auto Detailing — Jind's finest.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service, index) => (
            <ServiceCard key={service?.id} service={service} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default ServicesGrid;
