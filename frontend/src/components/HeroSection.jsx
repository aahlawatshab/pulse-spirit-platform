import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import luxuryCarImg from '../assets/luxury_black_sports_car_cinematic_dark_studio.jpg';

const PhoneIcon = Icons['Phone'] || Icons['HelpCircle'];
const MessageCircleIcon = Icons['MessageCircle'] || Icons['HelpCircle'];
const CalendarIcon = Icons['Calendar'] || Icons['HelpCircle'];
const ChevronDownIcon = Icons['ChevronDown'] || Icons['HelpCircle'];

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 4 + 3,
  delay: Math.random() * 3,
}));

const STREAKS = Array.from({ length: 5 }, (_, i) => ({
  id: i,
  top: 15 + i * 15,
  duration: 2.8 + i * 0.4,
  delay: i * 0.9,
  width: 120 + i * 40,
  opacity: 0.12 + i * 0.03,
}));

function HeroSection({ onBookingOpen }) {
  const [imgError, setImgError] = useState(false);
  const [streakKey, setStreakKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStreakKey(prev => prev + 1);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18, delayChildren: 0.3, ease: 'easeOut', duration: 0.6 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  const badgeVariants = {
    hidden: { opacity: 0, scaleX: 0 },
    visible: { opacity: 1, scaleX: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black"
      aria-label="Hero Section"
    >
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-[#111] to-[#222]" />

      <div className="absolute inset-0 z-[1] pointer-events-none">
        {PARTICLES.map(p => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-[#ffc000]"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              opacity: [0, 0.7, 0],
              scale: [0.6, 1.4, 0.6],
              y: [0, -18, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        <AnimatePresence>
          {STREAKS.map(s => (
            <motion.div
              key={`${streakKey}-${s.id}`}
              className="absolute h-px bg-gradient-to-r from-transparent via-[#ffc000] to-transparent"
              style={{ top: `${s.top}%`, opacity: s.opacity, width: s.width }}
              initial={{ x: '-20%', opacity: 0 }}
              animate={{ x: '120vw', opacity: [0, s.opacity, s.opacity, 0] }}
              exit={{ opacity: 0 }}
              transition={{
                duration: s.duration,
                delay: s.delay,
                ease: 'easeInOut',
                repeat: Infinity,
                repeatDelay: 6,
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      <div className="absolute inset-0 z-[3] flex items-end justify-center">
        {!imgError ? (
          <motion.img
            src={luxuryCarImg}
            alt="Premium Luxury Black Sports Car for Auto Detailing"
            data-imagine-id="herosection-car-image"
            className="w-full max-w-5xl object-cover object-center opacity-60 select-none"
            style={{ maskImage: 'linear-gradient(to top, #000 0%, transparent 90%)' }}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.6, scale: 1 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            onError={() => setImgError(true)}
            draggable={false}
          />
        ) : (
          <div className="w-full max-w-5xl h-96 bg-[#111]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-transparent" />
      </div>

      <div className="absolute inset-0 z-[4] flex items-center justify-center pointer-events-none">
        <div
          className="w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(255,192,0,0.07) 0%, transparent 70%)',
          }}
        />
      </div>

      <motion.div
        className="relative z-[5] flex flex-col items-center justify-center w-full px-6 md:px-12 lg:px-20 pt-32 pb-24 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={badgeVariants} className="mb-8 origin-left">
          <span
            className="inline-block border border-[#ffc000] text-[#ffc000] text-xs font-bold tracking-[0.35em] uppercase px-5 py-2"
            data-imagine-id="herosection-badge"
          >
            JIND&apos;S FINEST AUTO CARE
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black uppercase text-white leading-none mb-6"
          style={{ letterSpacing: '0.12em', fontFamily: '"Oswald", "Bebas Neue", Arial Black, sans-serif' }}
          data-imagine-id="herosection-title"
        >
          PREMIUM AUTO{' '}
          <span className="text-[#ffc000]" data-imagine-id="herosection-title-accent">DETAILING</span>
          <br />
          EXPERIENCE IN{' '}
          <span className="text-[#ffc000]" data-imagine-id="herosection-title-location">JIND</span>
        </motion.h1>

        <motion.div
          variants={itemVariants}
          className="w-24 h-0.5 bg-[#ffc000] mb-6"
        />

        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-base md:text-lg text-[#ffc000] font-bold uppercase tracking-[0.25em] mb-4 max-w-xl"
          data-imagine-id="herosection-subtitle"
        >
          LAMBORGHINI-INSPIRED FINISH, EVERY CAR.
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-xs sm:text-sm text-white/50 uppercase tracking-[0.2em] mb-12 max-w-lg"
          data-imagine-id="herosection-tagline"
        >
          Ceramic Coating &bull; Paint Correction &bull; Interior Detailing &bull; Luxury Wash
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-2xl"
        >
          <motion.button
            onClick={() => onBookingOpen?.()}
            className="group flex items-center gap-3 bg-[#ffc000] text-black font-black uppercase tracking-[0.2em] text-sm px-8 py-4 w-full sm:w-auto justify-center cursor-pointer border-0 outline-none"
            whileHover={{ y: -3, boxShadow: '0 0 32px 6px rgba(255,192,0,0.45)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            aria-label="Book Appointment"
            data-imagine-id="herosection-cta-booking"
          >
            <CalendarIcon size={17} className="flex-shrink-0" />
            <span>BOOK APPOINTMENT</span>
          </motion.button>

          <motion.a
            href="tel:+919999999999"
            className="group flex items-center gap-3 bg-transparent border border-[#ffc000] text-[#ffc000] font-black uppercase tracking-[0.2em] text-sm px-8 py-4 w-full sm:w-auto justify-center"
            whileHover={{ y: -3, backgroundColor: 'rgba(255,192,0,0.08)', boxShadow: '0 0 24px 4px rgba(255,192,0,0.25)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            aria-label="Call Now"
            data-imagine-id="herosection-cta-call"
          >
            <PhoneIcon size={17} className="flex-shrink-0" />
            <span>CALL NOW</span>
          </motion.a>

          <motion.a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 bg-transparent border border-white/30 text-white font-black uppercase tracking-[0.2em] text-sm px-8 py-4 w-full sm:w-auto justify-center"
            whileHover={{ y: -3, borderColor: '#ffc000', color: '#ffc000', boxShadow: '0 0 20px 2px rgba(255,192,0,0.15)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            aria-label="WhatsApp"
            data-imagine-id="herosection-cta-whatsapp"
          >
            <MessageCircleIcon size={17} className="flex-shrink-0" />
            <span>WHATSAPP</span>
          </motion.a>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-16 flex flex-row items-center justify-center gap-10 sm:gap-16"
        >
          {[
            { value: '500+', label: 'Cars Detailed' },
            { value: '5★', label: 'Rated Service' },
            { value: '7+', label: 'Years Experience' },
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1">
              <span
                className="text-2xl sm:text-3xl font-black text-[#ffc000] uppercase"
                style={{ fontFamily: '"Oswald", Arial Black, sans-serif', letterSpacing: '0.06em' }}
                data-imagine-id={`herosection-stat-${idx}-value`}
              >
                {stat?.value}
              </span>
              <span
                className="text-xs text-white/40 uppercase tracking-[0.18em]"
                data-imagine-id={`herosection-stat-${idx}-label`}
              >
                {stat?.label}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-14 flex flex-col items-center gap-2 opacity-40"
        >
          <span
            className="text-xs text-white uppercase tracking-[0.2em]"
            data-imagine-id="herosection-scroll-hint"
          >
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDownIcon size={18} className="text-[#ffc000]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
