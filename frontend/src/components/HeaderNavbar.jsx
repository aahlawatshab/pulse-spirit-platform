import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Booking', href: '#booking' },
  { label: 'Contact', href: '#contact' },
];

function HeaderNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  const PhoneIcon = Icons['Phone'] || Icons['HelpCircle'];
  const MenuIcon = Icons['Menu'] || Icons['HelpCircle'];
  const XIcon = Icons['X'] || Icons['HelpCircle'];
  const MessageCircleIcon = Icons['MessageCircle'] || Icons['HelpCircle'];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setActiveLink(href);
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCallNow = () => {
    window.location.href = 'tel:+919876543210';
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Hello%20Jimmy%20Auto%20Detailing', '_blank');
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/70 backdrop-blur-xl border-b border-[#ffc000]/30 shadow-[0_4px_32px_0_rgba(255,192,0,0.08)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">

            <motion.a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="flex-shrink-0"
              data-imagine-id="headernav-logo"
            >
              <span
                className="text-[#ffc000] font-black uppercase tracking-[0.28em] text-lg lg:text-xl leading-none select-none"
                style={{ fontFamily: "'Oswald', 'Bebas Neue', 'Impact', sans-serif" }}
                data-imagine-id="headernav-logo-text"
              >
                Jimmy Auto Detailing
              </span>
              <span
                className="block text-white/50 uppercase tracking-[0.45em] text-[9px] lg:text-[10px] mt-0.5 font-medium"
                style={{ fontFamily: "'Oswald', 'Bebas Neue', 'Impact', sans-serif" }}
                data-imagine-id="headernav-logo-sub"
              >
                Jind · Premium Auto Care
              </span>
            </motion.a>

            <ul className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link, idx) => (
                <li key={link.href} className="relative">
                  <motion.a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className={`uppercase font-bold tracking-[0.18em] text-[11px] transition-colors duration-200 ${
                      activeLink === link.href ? 'text-[#ffc000]' : 'text-white/80 hover:text-[#ffc000]'
                    }`}
                    style={{ fontFamily: "'Oswald', 'Bebas Neue', 'Impact', sans-serif" }}
                    data-imagine-id={`headernav-link-${idx}`}
                    whileHover="hover"
                    initial="rest"
                    animate="rest"
                  >
                    {link?.label}
                    <motion.span
                      className="absolute -bottom-1 left-0 h-[2px] bg-[#ffc000] block"
                      variants={{
                        rest: { width: activeLink === link.href ? '100%' : '0%' },
                        hover: { width: '100%' },
                      }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                    />
                  </motion.a>
                </li>
              ))}
            </ul>

            <div className="hidden lg:flex items-center gap-3">
              <motion.button
                onClick={handleCallNow}
                whileHover={{ boxShadow: '0 0 18px 4px rgba(255,192,0,0.45)', scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2 bg-[#ffc000] text-black uppercase font-black tracking-[0.18em] text-[11px] px-5 py-3 transition-all duration-200 hover:bg-[#ffcf33]"
                style={{ fontFamily: "'Oswald', 'Bebas Neue', 'Impact', sans-serif", borderRadius: 0 }}
                data-imagine-id="headernav-call-btn"
              >
                <PhoneIcon size={14} strokeWidth={2.5} />
                <span data-imagine-id="headernav-call-label">Call Now</span>
              </motion.button>

              <motion.button
                onClick={handleWhatsApp}
                whileHover={{ boxShadow: '0 0 18px 4px rgba(255,192,0,0.4)', scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center w-11 h-11 border-2 border-[#ffc000] text-[#ffc000] transition-all duration-200 hover:bg-[#ffc000] hover:text-black"
                style={{ borderRadius: 0 }}
                aria-label="Chat on WhatsApp"
                data-imagine-id="headernav-whatsapp-btn"
              >
                <MessageCircleIcon size={16} strokeWidth={2.5} />
              </motion.button>
            </div>

            <motion.button
              className="lg:hidden flex items-center justify-center w-10 h-10 text-[#ffc000] border border-[#ffc000]/40 transition-all duration-200 hover:border-[#ffc000] hover:bg-[#ffc000]/10"
              style={{ borderRadius: 0 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              whileTap={{ scale: 0.93 }}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              data-imagine-id="headernav-hamburger-btn"
            >
              {mobileOpen ? <XIcon size={20} strokeWidth={2} /> : <MenuIcon size={20} strokeWidth={2} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="fixed top-20 left-0 right-0 z-40 bg-black/90 backdrop-blur-2xl border-b-2 border-[#ffc000]/40 shadow-[0_8px_40px_0_rgba(255,192,0,0.12)]"
          >
            <div className="max-w-screen-xl mx-auto px-6 py-8 flex flex-col gap-0">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.06, duration: 0.3, ease: 'easeOut' }}
                  className={`block uppercase font-black tracking-[0.22em] text-base py-4 border-b border-white/5 transition-colors duration-200 ${
                    activeLink === link.href
                      ? 'text-[#ffc000]'
                      : 'text-white/80 hover:text-[#ffc000]'
                  }`}
                  style={{ fontFamily: "'Oswald', 'Bebas Neue', 'Impact', sans-serif" }}
                  data-imagine-id={`headernav-mobile-link-${idx}`}
                >
                  {link?.label}
                </motion.a>
              ))}

              <div className="flex items-center gap-3 pt-6">
                <motion.button
                  onClick={handleCallNow}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#ffc000] text-black uppercase font-black tracking-[0.18em] text-[11px] py-4 transition-all duration-200 active:bg-[#ffcf33]"
                  style={{ fontFamily: "'Oswald', 'Bebas Neue', 'Impact', sans-serif", borderRadius: 0 }}
                  data-imagine-id="headernav-mobile-call-btn"
                >
                  <PhoneIcon size={14} strokeWidth={2.5} />
                  <span data-imagine-id="headernav-mobile-call-label">Call Now</span>
                </motion.button>

                <motion.button
                  onClick={handleWhatsApp}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center w-14 h-14 border-2 border-[#ffc000] text-[#ffc000] transition-all duration-200 active:bg-[#ffc000] active:text-black"
                  style={{ borderRadius: 0 }}
                  aria-label="Chat on WhatsApp"
                  data-imagine-id="headernav-mobile-whatsapp-btn"
                >
                  <MessageCircleIcon size={20} strokeWidth={2.5} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default HeaderNavbar;
