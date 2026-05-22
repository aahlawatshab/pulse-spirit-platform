import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Booking', href: '#booking' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  { name: 'Instagram', icon: 'Instagram', href: '#' },
  { name: 'Facebook', icon: 'Facebook', href: '#' },
  { name: 'Youtube', icon: 'Youtube', href: '#' },
  { name: 'Twitter', icon: 'Twitter', href: '#' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function FooterSection() {
  return (
    <footer className="w-full bg-black border-t-0">
      <motion.div
        className="max-w-screen-xl mx-auto px-8 md:px-16 pt-20 pb-0 flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        <motion.div variants={itemVariants} className="mb-10 text-center">
          <span
            data-imagine-id="footersection-brand-primary"
            className="block text-3xl md:text-4xl font-bold tracking-[0.18em] uppercase text-amber-400 leading-none"
            style={undefined}
          >
            Jimmy
          </span>
          <span
            data-imagine-id="footersection-brand-secondary"
            className="block text-sm md:text-base tracking-[0.35em] uppercase text-white mt-1"
          >
            Auto Detailing Jind
          </span>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="w-16 h-px bg-amber-400 mb-10"
        />

        <motion.nav
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12"
          aria-label="Footer navigation"
        >
          {NAV_LINKS.map((link, idx) => (
            <motion.a
              key={link?.href}
              href={link?.href}
              data-imagine-id={`footersection-nav-link-${idx}`}
              className="text-xs tracking-[0.25em] uppercase text-gray-400 hover:text-amber-400 transition-colors duration-300 font-medium"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {link?.label}
            </motion.a>
          ))}
        </motion.nav>

        <motion.div
          variants={itemVariants}
          className="flex items-center gap-5 mb-16"
          aria-label="Social media links"
        >
          {SOCIAL_LINKS.map((social) => {
            const SocialIcon = Icons[social?.icon] || Icons['HelpCircle'];
            return (
              <motion.a
                key={social?.name}
                href={social?.href}
                aria-label={social?.name}
                data-imagine-id={`footersection-social-${social?.name?.toLowerCase()}`}
                className="w-10 h-10 rounded-full border border-amber-400 flex items-center justify-center text-amber-400 hover:bg-amber-400 hover:text-black transition-all duration-300"
                whileHover={{ scale: 1.12, brightness: 1.2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <SocialIcon size={16} strokeWidth={1.8} />
              </motion.a>
            );
          })}
        </motion.div>
      </motion.div>

      <div className="w-full border-t border-amber-400/20">
        <div className="max-w-screen-xl mx-auto px-8 md:px-16 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p
            data-imagine-id="footersection-copyright"
            className="text-xs text-gray-500 tracking-widest uppercase text-center md:text-left"
          >
            &copy; {new Date().getFullYear()} Jimmy Auto Detailing Jind. All rights reserved.
          </p>
          <p
            data-imagine-id="footersection-tagline"
            className="text-xs text-amber-400/60 tracking-widest uppercase text-center md:text-right"
          >
            Precision Detailing. Unmatched Finish.
          </p>
        </div>
      </div>
    </footer>
  );
}
