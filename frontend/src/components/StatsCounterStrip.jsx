import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const STATS = [
  { id: 'cars-detailed', value: 3800, suffix: '+', label: 'Cars Detailed', icon: 'Car' },
  { id: 'ceramic-coatings', value: 620, suffix: '+', label: 'Ceramic Coatings', icon: 'Shield' },
  { id: 'happy-customers', value: 2900, suffix: '+', label: 'Happy Customers', icon: 'Star' },
  { id: 'years-experience', value: 12, suffix: '', label: 'Years of Excellence', icon: 'Award' },
];

function useCountUp(target, duration, active) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, active]);

  return count;
}

function StatCard({ stat, index, active }) {
  const count = useCountUp(stat?.value, 1800, active);
  const IconComp = Icons[stat?.icon] || Icons['HelpCircle'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: 'easeOut' }}
      whileHover={{ scale: 1.04 }}
      className="flex flex-col items-center justify-center px-8 py-12 flex-1 min-w-0 relative group cursor-default border border-transparent hover:border-[#ffc000] transition-all duration-500"
      style={{}}
      data-imagine-id={`stats-counter-strip-card-${stat?.id}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
        transition={{ duration: 0.5, delay: index * 0.15 + 0.2, ease: 'easeOut' }}
        className="mb-4 text-[#ffc000] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
      >
        <IconComp size={28} strokeWidth={1.5} />
      </motion.div>

      <div
        className="font-['Oswald',_'Bebas_Neue',_sans-serif] text-[72px] md:text-[88px] lg:text-[96px] font-bold leading-none tracking-tight text-[#ffc000] select-none"
        data-imagine-id={`stats-counter-strip-number-${stat?.id}`}
      >
        {count.toLocaleString()}{stat?.suffix}
      </div>

      <p
        className="mt-4 text-white text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-center opacity-70 group-hover:opacity-100 transition-opacity duration-300"
        data-imagine-id={`stats-counter-strip-label-${stat?.id}`}
      >
        {stat?.label}
      </p>

      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-none" />
    </motion.div>
  );
}

function StatsCounterStrip() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="w-full bg-[#000000] relative overflow-hidden"
      aria-label="Statistics"
      data-imagine-id="stats-counter-strip-section"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_80px,rgba(255,192,0,0.025)_80px,rgba(255,192,0,0.025)_81px)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_80px,rgba(255,192,0,0.025)_80px,rgba(255,192,0,0.025)_81px)]" />
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{ originX: 0 }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-[#ffc000]"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(255,192,0,0.06)_0%,transparent_70%)]" />
      </motion.div>

      <div className="relative z-10 max-w-screen-xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x-0 md:divide-x divide-[#ffc000]/20">
          {STATS.map((stat, index) => (
            <StatCard
              key={stat?.id}
              stat={stat}
              index={index}
              active={isInView}
            />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
        style={{ originX: 1 }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ffc000]"
        aria-hidden="true"
      />
    </section>
  );
}

export default StatsCounterStrip;
