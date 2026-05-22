import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const MapPin = Icons['MapPin'] || Icons['HelpCircle'];
const Clock = Icons['Clock'] || Icons['HelpCircle'];
const Phone = Icons['Phone'] || Icons['HelpCircle'];
const MessageCircle = Icons['MessageCircle'] || Icons['HelpCircle'];
const Mail = Icons['Mail'] || Icons['HelpCircle'];
const ExternalLink = Icons['ExternalLink'] || Icons['HelpCircle'];

const CONTACT_INFO = {
  address: 'Near Water Tank, Model Town, Jind, Haryana 126102',
  hours: [
    { day: 'Monday – Saturday', time: '8:00 AM – 8:00 PM' },
    { day: 'Sunday', time: '9:00 AM – 5:00 PM' },
  ],
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'jimmyautodetailing@gmail.com',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const cardVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const rightVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full bg-black py-24 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 80% 40% at 50% 100%, rgba(255,192,0,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-screen-xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-16"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-4">
            <span className="block h-px w-12 bg-[#ffc000]" />
            <span
              data-imagine-id="contactsection-eyebrow"
              className="text-[#ffc000] text-xs font-bold tracking-[0.3em] uppercase font-sans"
            >
              Jimmy Auto Detailing Jind
            </span>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            data-imagine-id="contactsection-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-[0.12em] text-white leading-none"
            style={{ fontFamily: 'Oswald, Bebas Neue, Impact, sans-serif' }}
          >
            Visit or{' '}
            <span className="text-[#ffc000]">Contact Us</span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative border border-[#ffc000] bg-[#0a0a0a] overflow-hidden"
            style={{ minHeight: '420px' }}
          >
            <div className="absolute inset-0 z-0">
              <iframe
                title="Jimmy Auto Detailing Jind Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55793.96792253394!2d76.28602!3d29.31588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391228b9a97abc35%3A0xb3e08e7c5e7a5f3!2sJind%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) invert(0.92) contrast(1.1)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black via-black/80 to-transparent p-6 flex items-end justify-between">
              <div>
                <p
                  data-imagine-id="contactsection-map-label"
                  className="text-[#ffc000] text-xs font-bold tracking-[0.25em] uppercase mb-1"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  Our Location
                </p>
                <p
                  data-imagine-id="contactsection-map-address"
                  className="text-white text-sm font-medium"
                >
                  Jind, Haryana
                </p>
              </div>
              <motion.a
                href={`https://maps.google.com/?q=Jind+Haryana`}
                target="_blank"
                rel="noopener noreferrer"
                data-imagine-id="contactsection-map-link"
                aria-label="Open in Google Maps"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 border border-[#ffc000] text-[#ffc000] text-xs font-bold uppercase tracking-widest px-4 py-2 bg-black hover:bg-[#ffc000] hover:text-black transition-colors duration-200"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                <ExternalLink size={14} />
                <span>Open Map</span>
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            variants={rightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-between gap-8 border border-[#222] bg-[#0a0a0a] p-8 lg:p-10"
          >
            <div className="space-y-8">
              <div>
                <p
                  data-imagine-id="contactsection-address-label"
                  className="text-[#ffc000] text-xs font-bold tracking-[0.3em] uppercase mb-2"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  <MapPin size={12} className="inline mr-2 mb-0.5" />
                  Address
                </p>
                <p
                  data-imagine-id="contactsection-address-value"
                  className="text-white text-base font-bold leading-relaxed"
                  style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '0.04em' }}
                >
                  {CONTACT_INFO?.address}
                </p>
              </div>

              <div>
                <p
                  data-imagine-id="contactsection-hours-label"
                  className="text-[#ffc000] text-xs font-bold tracking-[0.3em] uppercase mb-3"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  <Clock size={12} className="inline mr-2 mb-0.5" />
                  Opening Hours
                </p>
                <ul className="space-y-2">
                  {CONTACT_INFO?.hours?.map((h, idx) => (
                    <li key={idx} className="flex items-center justify-between gap-4">
                      <span
                        data-imagine-id={`contactsection-hours-${idx}-day`}
                        className="text-white/60 text-sm uppercase tracking-wider"
                        style={{ fontFamily: 'Oswald, sans-serif' }}
                      >
                        {h?.day}
                      </span>
                      <span
                        data-imagine-id={`contactsection-hours-${idx}-time`}
                        className="text-[#ffc000] text-sm font-bold tracking-wide"
                        style={{ fontFamily: 'Oswald, sans-serif' }}
                      >
                        {h?.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <p
                  data-imagine-id="contactsection-contact-label"
                  className="text-[#ffc000] text-xs font-bold tracking-[0.3em] uppercase mb-1"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  Contact Methods
                </p>
                <a
                  href={`tel:${CONTACT_INFO?.phone?.replace(/\s/g, '')}`}
                  data-imagine-id="contactsection-phone-link"
                  aria-label="Call Jimmy Auto Detailing"
                  className="flex items-center gap-3 text-white/70 hover:text-white text-sm uppercase tracking-widest transition-colors duration-200 group"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  <Phone size={15} className="text-[#ffc000] flex-shrink-0" />
                  <span>{CONTACT_INFO?.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${CONTACT_INFO?.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-imagine-id="contactsection-wa-link"
                  aria-label="WhatsApp Jimmy Auto Detailing"
                  className="flex items-center gap-3 text-white/70 hover:text-white text-sm uppercase tracking-widest transition-colors duration-200 group"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  <MessageCircle size={15} className="text-[#ffc000] flex-shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO?.email}`}
                  data-imagine-id="contactsection-email-link"
                  aria-label="Email Jimmy Auto Detailing"
                  className="flex items-center gap-3 text-white/70 hover:text-white text-sm uppercase tracking-widest transition-colors duration-200 group"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  <Mail size={15} className="text-[#ffc000] flex-shrink-0" />
                  <span>{CONTACT_INFO?.email}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-[#222]">
              <motion.a
                href={`https://wa.me/${CONTACT_INFO?.whatsapp}?text=Hello%20Jimmy%20Auto%20Detailing%2C%20I%20am%20interested%20in%20your%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                data-imagine-id="contactsection-wa-btn"
                aria-label="Chat on WhatsApp"
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 0 24px 4px rgba(255,192,0,0.45)',
                }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 flex items-center justify-center gap-3 bg-[#ffc000] text-black font-black uppercase tracking-[0.2em] py-4 px-6 text-sm transition-all duration-200"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                <MessageCircle size={17} />
                <span>WhatsApp</span>
              </motion.a>
              <motion.a
                href={`tel:${CONTACT_INFO?.phone?.replace(/\s/g, '')}`}
                data-imagine-id="contactsection-call-btn"
                aria-label="Call Now"
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 0 24px 4px rgba(255,192,0,0.3)',
                }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 flex items-center justify-center gap-3 border border-[#ffc000] text-[#ffc000] font-black uppercase tracking-[0.2em] py-4 px-6 text-sm hover:bg-[#ffc000] hover:text-black transition-all duration-200"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                <Phone size={17} />
                <span>Call Now</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
