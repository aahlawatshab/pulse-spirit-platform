import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const PhoneIcon = Icons['Phone'] || Icons['HelpCircle'];
const MessageCircleIcon = Icons['MessageCircle'] || Icons['HelpCircle'];
const CalendarIcon = Icons['Calendar'] || Icons['HelpCircle'];
const NavigationIcon = Icons['Navigation'] || Icons['HelpCircle'];

const ACTIONS = [
  {
    id: 'call',
    label: 'Call',
    Icon: PhoneIcon,
    href: 'tel:+911234567890',
    ariaLabel: 'Call Jimmy Auto Detailing',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    Icon: MessageCircleIcon,
    href: 'https://wa.me/911234567890',
    ariaLabel: 'WhatsApp Jimmy Auto Detailing',
  },
  {
    id: 'book',
    label: 'Book',
    Icon: CalendarIcon,
    href: '#booking',
    ariaLabel: 'Book a detailing appointment',
    isBooking: true,
  },
  {
    id: 'directions',
    label: 'Directions',
    Icon: NavigationIcon,
    href: 'https://maps.google.com/?q=Jind,Haryana,India',
    ariaLabel: 'Get directions to Jimmy Auto Detailing Jind',
  },
];

export default function FloatingDockMobile({ isModalOpen = false }) {
  const [pressedId, setPressedId] = useState(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(!isModalOpen);
  }, [isModalOpen]);

  const handleAction = (action) => {
    if (action?.isBooking) {
      const section = document.getElementById('booking') || document.querySelector('[id="booking"]');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    if (action?.href) {
      window.open(action.href, action.id === 'call' ? '_self' : '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed bottom-5 left-1/2 z-50 md:hidden"
          style={{ transform: 'translateX(-50%)', width: '80vw' }}
          role="navigation"
          aria-label="Quick contact actions"
        >
          <div
            className="flex items-center justify-around px-4 py-0"
            style={{
              background: '#000000',
              height: '80px',
              boxShadow: '0 0 32px 4px rgba(255,192,0,0.18), 0 8px 40px rgba(0,0,0,0.85)',
              borderTop: '1.5px solid rgba(255,192,0,0.22)',
            }}
          >
            {ACTIONS.map((action, idx) => {
              const ActionIcon = action?.Icon;
              const isPressed = pressedId === action?.id;
              return (
                <motion.button
                  key={action?.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * idx, duration: 0.38, ease: 'easeOut' }}
                  whileTap={{ scale: 0.88 }}
                  aria-label={action?.ariaLabel}
                  data-imagine-id={`floating-dock-mobile-btn-${action?.id}`}
                  onPointerDown={() => setPressedId(action?.id)}
                  onPointerUp={() => {
                    setPressedId(null);
                    handleAction(action);
                  }}
                  onPointerLeave={() => setPressedId(null)}
                  className="flex flex-col items-center justify-center gap-1 select-none outline-none focus:outline-none"
                  style={{
                    background: '#000000',
                    border: 'none',
                    borderRadius: 0,
                    width: '56px',
                    height: '56px',
                    cursor: 'pointer',
                    boxShadow: isPressed
                      ? '0 0 18px 6px rgba(255,192,0,0.55), inset 0 0 12px rgba(255,192,0,0.18)'
                      : 'none',
                    transition: 'box-shadow 0.15s ease',
                  }}
                >
                  {ActionIcon && (
                    <ActionIcon
                      size={22}
                      strokeWidth={2}
                      style={{
                        color: isPressed ? '#fff8e1' : '#ffc000',
                        filter: isPressed
                          ? 'drop-shadow(0 0 8px #ffc000)'
                          : 'none',
                        transition: 'color 0.15s ease, filter 0.15s ease',
                      }}
                    />
                  )}
                  <span
                    data-imagine-id={`floating-dock-mobile-label-${action?.id}`}
                    className="text-center leading-none"
                    style={{
                      color: isPressed ? '#ffc000' : '#a07800',
                      fontSize: '9px',
                      letterSpacing: '0.12em',
                      fontFamily: 'Oswald, sans-serif',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                      transition: 'color 0.15s ease',
                    }}
                  >
                    {action?.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
