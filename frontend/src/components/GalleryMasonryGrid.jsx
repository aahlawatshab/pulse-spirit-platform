import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import img1 from '../assets/luxury_black_sports_car_cinematic_dark_studio.jpg';
import img2 from '../assets/ceramic_coating_car_detailing_professional.jpg';
import img3 from '../assets/car_interior_deep_cleaning_luxury.jpg';
import img4 from '../assets/paint_correction_polishing_car.jpg';
import img5 from '../assets/luxury_car_shine_reflection.jpg';
import img6 from '../assets/premium_car_wash_detailing_studio.jpg';
import img7 from '../assets/luxury_suv_dark_background_studio.jpg';
import img8 from '../assets/auto_detailing_professional_workshop.jpg';
import img9 from '../assets/car_detailing_before_after_transformation.jpg';
import img10 from '../assets/premium_automotive_care_studio.jpg';

const GALLERY_ITEMS = [
  { id: 1, src: img1, alt: 'Cinematic Black Sports Car', label: 'EXTERIOR DETAIL' },
  { id: 2, src: img2, alt: 'Ceramic Coating Application', label: 'CERAMIC COATING' },
  { id: 3, src: img3, alt: 'Luxury Interior Deep Clean', label: 'INTERIOR DETAIL' },
  { id: 4, src: img4, alt: 'Paint Correction & Polish', label: 'PAINT CORRECTION' },
  { id: 5, src: img5, alt: 'Luxury Car Shine Reflection', label: 'GLOSS FINISH' },
  { id: 6, src: img6, alt: 'Premium Car Wash Studio', label: 'PREMIUM WASH' },
  { id: 7, src: img7, alt: 'Luxury SUV Dark Studio', label: 'SUV PACKAGE' },
  { id: 8, src: img8, alt: 'Professional Workshop', label: 'STUDIO DETAIL' },
  { id: 9, src: img9, alt: 'Before & After Transformation', label: 'TRANSFORMATION' },
  { id: 10, src: img10, alt: 'Premium Automotive Care', label: 'FULL DETAIL' },
];

const CloseIcon = Icons['X'] || Icons['HelpCircle'];
const ArrowLeftIcon = Icons['ChevronLeft'] || Icons['HelpCircle'];
const ArrowRightIcon = Icons['ChevronRight'] || Icons['HelpCircle'];
const ZoomIcon = Icons['ZoomIn'] || Icons['HelpCircle'];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

const lightboxVariants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
};

export default function GalleryMasonryGrid() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});

  const openLightbox = useCallback((index) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  }, []);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Escape') closeLightbox();
    },
    [goNext, goPrev, closeLightbox]
  );

  const handleImageLoad = useCallback((id) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  }, []);

  const handleImageError = useCallback((e) => {
    e.currentTarget.src = 'https://placehold.co/800x600/111111/ffc000?text=JIMMY+AUTO';
  }, []);

  const currentItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="w-full bg-black py-20 px-4 md:px-10 lg:px-16"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <div className="max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <p
            data-imagine-id="gallery-masonry-eyebrow"
            className="text-[#ffc000] text-xs tracking-[0.35em] uppercase font-bold mb-3 font-outfit"
          >
            Our Portfolio
          </p>
          <h2
            data-imagine-id="gallery-masonry-title"
            className="text-white text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-widest leading-none font-outfit"
          >
            DETAIL GALLERY
          </h2>
          <div className="mt-5 mx-auto w-20 h-[2px] bg-[#ffc000]" />
          <p
            data-imagine-id="gallery-masonry-subtitle"
            className="mt-5 text-white/50 text-sm tracking-widest uppercase font-outfit"
          >
            Jimmy Auto Detailing Jind — Precision. Excellence. Gold Standard.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-3 space-y-3"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="relative break-inside-avoid mb-3 group cursor-pointer overflow-hidden bg-[#111]"
              onClick={() => openLightbox(idx)}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {!loadedImages[item.id] && (
                <div className="absolute inset-0 z-10 bg-[#111] animate-pulse flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-[#ffc000]/40 border-t-[#ffc000] rounded-full animate-spin" />
                </div>
              )}

              <img
                data-imagine-id={`gallery-masonry-img-${idx}`}
                src={item.src}
                alt={item.alt}
                loading="lazy"
                onLoad={() => handleImageLoad(item.id)}
                onError={handleImageError}
                className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-2 pointer-events-none"
                style={{ boxShadow: '0 0 32px 4px #ffc00044 inset' }}
              >
                <ZoomIcon className="text-[#ffc000] w-7 h-7" strokeWidth={1.5} />
                <span
                  data-imagine-id={`gallery-masonry-label-${idx}`}
                  className="text-[#ffc000] text-[10px] tracking-[0.25em] uppercase font-black font-outfit"
                >
                  {item?.label}
                </span>
              </motion.div>

              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: '0 0 20px 2px #ffc00055' }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && currentItem && (
          <motion.div
            key="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-10"
            onClick={closeLightbox}
          >
            <motion.div
              key={lightboxIndex}
              variants={lightboxVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative max-w-5xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="relative w-full"
                style={{ boxShadow: '0 0 48px 6px #ffc00066, 0 0 0 2px #ffc000' }}
              >
                <img
                  data-imagine-id="gallery-masonry-lightbox-img"
                  src={currentItem?.src}
                  alt={currentItem?.alt}
                  onError={handleImageError}
                  className="w-full max-h-[75vh] object-contain block bg-black"
                />

                <div className="absolute bottom-0 left-0 right-0 bg-black/80 px-6 py-3 flex items-center justify-between">
                  <span
                    data-imagine-id="gallery-masonry-lightbox-label"
                    className="text-[#ffc000] text-xs tracking-[0.3em] uppercase font-black font-outfit"
                  >
                    {currentItem?.label}
                  </span>
                  <span
                    data-imagine-id="gallery-masonry-lightbox-counter"
                    className="text-white/40 text-xs tracking-widest font-outfit"
                  >
                    {lightboxIndex + 1} / {GALLERY_ITEMS.length}
                  </span>
                </div>
              </div>

              <button
                data-imagine-id="gallery-masonry-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute -top-12 right-0 text-white/70 hover:text-[#ffc000] transition-colors duration-200 p-2"
              >
                <CloseIcon className="w-7 h-7" strokeWidth={1.5} />
              </button>

              <button
                data-imagine-id="gallery-masonry-lightbox-prev"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 text-white/60 hover:text-[#ffc000] transition-colors duration-200 p-2 hidden md:flex items-center justify-center"
              >
                <ArrowLeftIcon className="w-9 h-9" strokeWidth={1.5} />
              </button>

              <button
                data-imagine-id="gallery-masonry-lightbox-next"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 text-white/60 hover:text-[#ffc000] transition-colors duration-200 p-2 hidden md:flex items-center justify-center"
              >
                <ArrowRightIcon className="w-9 h-9" strokeWidth={1.5} />
              </button>

              <div className="flex gap-3 mt-6 md:hidden">
                <button
                  data-imagine-id="gallery-masonry-lightbox-prev-mobile"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="text-white/60 hover:text-[#ffc000] transition-colors duration-200 p-3 border border-white/10 hover:border-[#ffc000]/40"
                >
                  <ArrowLeftIcon className="w-6 h-6" strokeWidth={1.5} />
                </button>
                <button
                  data-imagine-id="gallery-masonry-lightbox-next-mobile"
                  onClick={goNext}
                  aria-label="Next image"
                  className="text-white/60 hover:text-[#ffc000] transition-colors duration-200 p-3 border border-white/10 hover:border-[#ffc000]/40"
                >
                  <ArrowRightIcon className="w-6 h-6" strokeWidth={1.5} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
