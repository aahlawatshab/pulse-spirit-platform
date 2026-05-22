import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import carImg from '../assets/luxury_black_sports_car_cinematic_dark_studio.jpg';

const PARTICLES = [
  { id: 0, x: '12%', y: '20%', size: 3, duration: 4.2, delay: 0.3 },
  { id: 1, x: '82%', y: '15%', size: 2, duration: 5.1, delay: 0.8 },
  { id: 2, x: '65%', y: '75%', size: 4, duration: 3.8, delay: 0.1 },
  { id: 3, x: '28%', y: '68%', size: 2, duration: 4.7, delay: 1.2 },
  { id: 4, x: '90%', y: '55%', size: 3, duration: 5.5, delay: 0.5 },
  { id: 5, x: '5%',  y: '45%', size: 2, duration: 4.0, delay: 0.9 },
  { id: 6, x: '50%', y: '8%',  size: 3, duration: 6.0, delay: 0.2 },
  { id: 7, x: '38%', y: '88%', size: 2, duration: 4.4, delay: 1.5 },
];

export default function PreloaderCinematic() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const rafRef = useRef(null);
  const startRef = useRef(null);
  const DURATION = 2800;

  useEffect(() => {
    startRef.current = performance.now();
    const tick = (now) => {
      const elapsed = now - (startRef.current ?? now);
      const pct = Math.min(elapsed / DURATION, 1);
      const eased = 1 - Math.pow(1 - pct, 3);
      setProgress(Math.round(eased * 100));
      if (pct < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 600);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const letterVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.05 * i + 0.3, duration: 0.55, ease: 'easeOut' },
    }),
  };

  const LINE1 = 'JIMMY AUTO';
  const LINE2 = 'DETAILING';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-6%' }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          aria-label="Loading Jimmy Auto Detailing"
          role="status"
        >

          {PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: p.x,
                top: p.y,
                width: p.size,
                height: p.size,
                background: '#ffc000',
                boxShadow: `0 0 ${p.size * 3}px #ffc000`,
              }}
              animate={{
                y: [0, -18, 0, 12, 0],
                opacity: [0.15, 0.7, 0.15, 0.55, 0.15],
                scale: [1, 1.4, 1, 1.2, 1],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          <div className="relative flex flex-col items-center gap-8 px-8 w-full max-w-2xl">

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="w-16 origin-left"
              style={{ height: 2, background: '#ffc000' }}
            />

            <div className="flex flex-col items-center gap-1 select-none">
              <div
                className="flex overflow-hidden"
                aria-hidden="true"
              >
                {LINE1.split('').map((ch, i) => (
                  <motion.span
                    key={`l1-${i}`}
                    data-imagine-id={`preloadercinematic-line1-char-${i}`}
                    className="font-oswald text-4xl md:text-6xl lg:text-7xl font-bold tracking-widest leading-none"
                    style={{ color: i < 5 ? '#ffc000' : '#ffffff' }}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    custom={i}
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </motion.span>
                ))}
              </div>

              <div
                className="flex overflow-hidden"
                aria-hidden="true"
              >
                {LINE2.split('').map((ch, i) => (
                  <motion.span
                    key={`l2-${i}`}
                    data-imagine-id={`preloadercinematic-line2-char-${i}`}
                    className="font-oswald text-4xl md:text-6xl lg:text-7xl font-bold tracking-widest leading-none text-white"
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    custom={LINE1.length + i}
                  >
                    {ch}
                  </motion.span>
                ))}
              </div>

              <motion.p
                data-imagine-id="preloadercinematic-tagline"
                className="font-oswald text-xs md:text-sm tracking-[0.35em] text-neutral-400 uppercase mt-2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6, ease: 'easeOut' }}
              >
                Jind — Premium Auto Detailing
              </motion.p>
            </div>

            <motion.div
              className="w-full relative overflow-hidden"
              style={{ height: 6, background: '#1a1a1a' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <motion.div
                className="absolute inset-y-0 left-0"
                style={{ background: '#ffc000', boxShadow: '0 0 12px #ffc000, 0 0 24px #ffc00066' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.12 }}
              />
            </motion.div>

            <motion.p
              data-imagine-id="preloadercinematic-progress-label"
              className="font-oswald text-xs tracking-[0.25em] text-neutral-500 uppercase -mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              {progress < 100 ? `Loading ${progress}%` : 'Welcome'}
            </motion.p>

            <motion.div
              className="w-full max-w-lg overflow-hidden mt-2"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 0.22, scale: 1 }}
              transition={{ delay: 1.1, duration: 1.0, ease: 'easeOut' }}
            >
              <img
                src={carImg}
                alt="Luxury car silhouette"
                data-imagine-id="preloadercinematic-car-image"
                className="w-full object-cover object-center"
                style={{ height: 160, filter: 'grayscale(100%) contrast(1.2)' }}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </motion.div>
          </div>

          <motion.div
            className="absolute bottom-8 flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.6 }}
          >
            <span
              data-imagine-id="preloadercinematic-brand-footer"
              className="font-oswald text-[10px] tracking-[0.4em] text-neutral-600 uppercase"
            >
              Jimmy Auto Detailing &copy; Jind
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
