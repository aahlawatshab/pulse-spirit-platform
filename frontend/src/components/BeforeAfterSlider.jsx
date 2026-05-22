import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import beforeImg from '../assets/car_detailing_before_after_transformation.jpg';
import afterImg from '../assets/luxury_car_shine_reflection.jpg';

const ChevronLeftIcon = Icons['ChevronLeft'] || Icons['HelpCircle'];
const ChevronRightIcon = Icons['ChevronRight'] || Icons['HelpCircle'];
const XIcon = Icons['X'] || Icons['HelpCircle'];
const ZoomInIcon = Icons['ZoomIn'] || Icons['HelpCircle'];
const MoveHorizontalIcon = Icons['MoveHorizontal'] || Icons['HelpCircle'];

export default function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSide, setModalSide] = useState('after');
  const [hintVisible, setHintVisible] = useState(true);
  const containerRef = useRef(null);
  const animFrameRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setHintVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const calcPos = useCallback((clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(raw, 2), 98));
  }, []);

  const onMouseDown = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
    setHintVisible(false);
  }, []);

  const onMouseMove = useCallback((e) => {
    if (!isDragging) return;
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    animFrameRef.current = requestAnimationFrame(() => calcPos(e.clientX));
  }, [isDragging, calcPos]);

  const onMouseUp = useCallback(() => setIsDragging(false), []);

  const onTouchStart = useCallback((e) => {
    setIsDragging(true);
    setHintVisible(false);
  }, []);

  const onTouchMove = useCallback((e) => {
    if (!isDragging) return;
    const touch = e.touches?.[0];
    if (!touch) return;
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    animFrameRef.current = requestAnimationFrame(() => calcPos(touch.clientX));
  }, [isDragging, calcPos]);

  const onTouchEnd = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('touchend', onTouchEnd);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [isDragging, onMouseMove, onMouseUp, onTouchMove, onTouchEnd]);

  const openModal = (side) => {
    setModalSide(side);
    setModalOpen(true);
  };

  return (
    <section className="w-full bg-black py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <p
            data-imagine-id="beforeafterslider-eyebrow"
            className="text-xs tracking-[0.35em] uppercase text-[#ffc000] font-bold mb-3 font-oswald"
          >
            Visual Proof
          </p>
          <h2
            data-imagine-id="beforeafterslider-heading"
            className="text-4xl md:text-6xl font-black uppercase tracking-widest text-white leading-none font-oswald"
          >
            The Transformation
          </h2>
          <div className="w-16 h-[2px] bg-[#ffc000] mx-auto mt-5" />
          <p
            data-imagine-id="beforeafterslider-subheading"
            className="mt-5 text-sm md:text-base text-white/50 tracking-widest uppercase font-oswald"
          >
            Drag the slider to reveal the difference
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative w-full select-none border border-[#ffc000]/30"
          style={{ boxShadow: isDragging ? '0 0 40px 4px #ffc00044' : '0 0 0px 0px transparent', transition: 'box-shadow 0.4s' }}
          ref={containerRef}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
        >
          <div className="relative w-full overflow-hidden" style={{ paddingBottom: '52%' }}>

            <img
              data-imagine-id="beforeafterslider-after-img"
              src={afterImg}
              alt="After detailing — ultra-glossy shine"
              className="absolute inset-0 w-full h-full object-cover object-center"
              onError={(e) => { e.currentTarget.src = 'https://placehold.co/1200x630/111/ffc000?text=AFTER'; }}
            />

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                data-imagine-id="beforeafterslider-before-img"
                src={beforeImg}
                alt="Before detailing — dull and dirty"
                className="absolute inset-0 w-full h-full object-cover object-center brightness-75 saturate-50 contrast-90"
                onError={(e) => { e.currentTarget.src = 'https://placehold.co/1200x630/222/888?text=BEFORE'; }}
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            <div
              className="absolute inset-y-0 z-10 flex items-center justify-center"
              style={{ left: `calc(${sliderPos}% - 22px)` }}
            >
              <div className="absolute inset-y-0 left-[22px] w-[2px] bg-[#ffc000]"
                style={{ boxShadow: '0 0 8px 2px #ffc00099' }}
              />
              <motion.div
                className="relative z-20 w-11 h-11 bg-[#ffc000] flex items-center justify-center cursor-grab active:cursor-grabbing"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onMouseDown={onMouseDown}
                onTouchStart={onTouchStart}
                style={{ boxShadow: isDragging ? '0 0 24px 6px #ffc000aa' : '0 0 12px 2px #ffc00066' }}
              >
                <MoveHorizontalIcon size={20} className="text-black" strokeWidth={2.5} />
              </motion.div>
            </div>

            <AnimatePresence>
              {isDragging && (
                <>
                  <motion.div
                    key="arrow-left"
                    initial={{ opacity: 0, x: 0 }}
                    animate={{ opacity: 1, x: -8 }}
                    exit={{ opacity: 0 }}
                    transition={{ repeat: Infinity, repeatType: 'mirror', duration: 0.6 }}
                    className="absolute top-1/2 -translate-y-1/2 z-20 pointer-events-none"
                    style={{ left: `calc(${sliderPos}% - 52px)` }}
                  >
                    <ChevronLeftIcon size={22} className="text-[#ffc000]" strokeWidth={3} />
                  </motion.div>
                  <motion.div
                    key="arrow-right"
                    initial={{ opacity: 0, x: 0 }}
                    animate={{ opacity: 1, x: 8 }}
                    exit={{ opacity: 0 }}
                    transition={{ repeat: Infinity, repeatType: 'mirror', duration: 0.6 }}
                    className="absolute top-1/2 -translate-y-1/2 z-20 pointer-events-none"
                    style={{ left: `calc(${sliderPos}% + 30px)` }}
                  >
                    <ChevronRightIcon size={22} className="text-[#ffc000]" strokeWidth={3} />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {hintVisible && (
                <motion.div
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
                >
                  <div className="flex items-center gap-3 bg-black/70 border border-[#ffc000]/40 px-5 py-3">
                    <MoveHorizontalIcon size={16} className="text-[#ffc000]" />
                    <span
                      data-imagine-id="beforeafterslider-hint-text"
                      className="text-xs uppercase tracking-[0.2em] text-white/80 font-oswald"
                    >
                      Drag to Compare
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div
              className="absolute top-3 left-3 z-10 bg-black/70 border border-white/10 px-3 py-1 pointer-events-none"
            >
              <span
                data-imagine-id="beforeafterslider-label-before"
                className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-oswald font-bold"
              >
                Before
              </span>
            </div>

            <div
              className="absolute top-3 right-3 z-10 bg-[#ffc000]/10 border border-[#ffc000]/40 px-3 py-1 pointer-events-none"
            >
              <span
                data-imagine-id="beforeafterslider-label-after"
                className="text-[10px] uppercase tracking-[0.25em] text-[#ffc000] font-oswald font-bold"
              >
                After
              </span>
            </div>

          </div>
        </motion.div>

        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            data-imagine-id="beforeafterslider-btn-before"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openModal('before')}
            className="flex items-center justify-center gap-2 border border-white/20 bg-black text-white/70 uppercase tracking-[0.2em] text-xs font-bold py-3 px-8 font-oswald hover:border-white/50 transition-colors duration-200"
          >
            <ZoomInIcon size={14} />
            View Before
          </motion.button>
          <motion.button
            data-imagine-id="beforeafterslider-btn-after"
            whileHover={{ scale: 1.03, boxShadow: '0 0 20px 3px #ffc00055' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openModal('after')}
            className="flex items-center justify-center gap-2 border border-[#ffc000] bg-[#ffc000] text-black uppercase tracking-[0.2em] text-xs font-black py-3 px-8 font-oswald"
          >
            <ZoomInIcon size={14} />
            View After
          </motion.button>
        </div>

      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-10"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative max-w-4xl w-full border border-[#ffc000]/40"
              style={{ boxShadow: '0 0 60px 6px #ffc00033' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-0 left-0 right-0 flex items-center justify-between bg-black border-b border-[#ffc000]/30 px-5 py-3 z-10">
                <span
                  data-imagine-id="beforeafterslider-modal-label"
                  className="text-xs uppercase tracking-[0.3em] font-bold font-oswald text-[#ffc000]"
                >
                  {modalSide === 'after' ? 'After — Showroom Shine' : 'Before — Original State'}
                </span>
                <button
                  data-imagine-id="beforeafterslider-modal-close"
                  onClick={() => setModalOpen(false)}
                  className="text-white/50 hover:text-[#ffc000] transition-colors duration-200"
                  aria-label="Close lightbox"
                >
                  <XIcon size={18} />
                </button>
              </div>
              <div className="pt-12">
                <img
                  data-imagine-id="beforeafterslider-modal-img"
                  src={modalSide === 'after' ? afterImg : beforeImg}
                  alt={modalSide === 'after' ? 'After detailing' : 'Before detailing'}
                  className={`w-full object-cover ${
                    modalSide === 'before' ? 'brightness-75 saturate-50 contrast-90' : ''
                  }`}
                  onError={(e) => {
                    e.currentTarget.src = modalSide === 'after'
                      ? 'https://placehold.co/1200x700/111/ffc000?text=AFTER'
                      : 'https://placehold.co/1200x700/222/888?text=BEFORE';
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}