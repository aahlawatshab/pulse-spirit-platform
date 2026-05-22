import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const StarIcon = Icons['Star'] || Icons['HelpCircle'];
const ChevronLeftIcon = Icons['ChevronLeft'] || Icons['HelpCircle'];
const ChevronRightIcon = Icons['ChevronRight'] || Icons['HelpCircle'];
const ExternalLinkIcon = Icons['ExternalLink'] || Icons['HelpCircle'];

const REVIEWS = [
  {
    id: 1,
    name: 'RAHUL SHARMA',
    date: 'NOVEMBER 2024',
    rating: 5,
    quote: 'Absolutely flawless ceramic coating job. My BMW looks like it just rolled off the showroom floor. Jimmy and his team have an obsessive attention to detail that truly sets them apart.',
    service: 'Ceramic Coating',
  },
  {
    id: 2,
    name: 'PRIYA MALHOTRA',
    date: 'OCTOBER 2024',
    rating: 5,
    quote: 'Brought in my Audi after a terrible monsoon season. The paint correction and full detail transformed the car completely. Worth every rupee — a truly premium experience.',
    service: 'Paint Correction',
  },
  {
    id: 3,
    name: 'ARJUN KAPOOR',
    date: 'SEPTEMBER 2024',
    rating: 5,
    quote: 'The interior deep clean on my Range Rover was nothing short of miraculous. Immaculate results, professional staff, and the facility is spotless. This is world-class detailing.',
    service: 'Interior Detailing',
  },
  {
    id: 4,
    name: 'VIKRAM SINGH',
    date: 'AUGUST 2024',
    rating: 5,
    quote: 'Had the full signature package on my Porsche Macan. The team treated it like their own vehicle. Transparent pricing, zero shortcuts. I will never go anywhere else in Jind.',
    service: 'Signature Package',
  },
  {
    id: 5,
    name: 'NEHA JOSHI',
    date: 'JULY 2024',
    rating: 5,
    quote: 'Trusted Jimmy Auto Detailing with my new Mercedes GLE and they exceeded every expectation. The paint protection film application is invisible and perfect. Exceptional craftsmanship.',
    service: 'Paint Protection Film',
  },
];

const STARS_DISPLAY = [1, 2, 3, 4, 5];

const cardVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.48, ease: 'easeOut' },
  },
  exit: (dir) => ({
    x: dir > 0 ? -120 : 120,
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.36, ease: 'easeIn' },
  }),
};

const floatVariants = {
  animate: {
    y: [0, -8, 0],
    transition: {
      duration: 3.6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: 'easeOut', delay: 0.2 },
  },
};

export default function ReviewsTestimonialsCarousel() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  const total = REVIEWS.length;

  const goTo = (idx, dir) => {
    setDirection(dir);
    setActive(idx);
  };

  const handlePrev = () => {
    const next = (active - 1 + total) % total;
    goTo(next, -1);
  };

  const handleNext = () => {
    const next = (active + 1) % total;
    goTo(next, 1);
  };

  const handleDot = (idx) => {
    goTo(idx, idx > active ? 1 : -1);
  };

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(() => {
        setDirection(1);
        setActive((prev) => (prev + 1) % total);
      }, 5200);
    }
    return () => clearInterval(intervalRef.current);
  }, [paused, total]);

  const review = REVIEWS?.[active];

  return (
    <section
      id="reviews"
      className="relative w-full bg-black py-24 md:py-32 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-0 w-full h-px bg-[#ffc000] opacity-20" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-[#ffc000] opacity-20" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#ffc000] opacity-[0.03] blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#ffc000] opacity-[0.03] blur-3xl" />
      </div>

      <div className="relative max-w-screen-xl mx-auto px-6 md:px-12 lg:px-20">

        <motion.div
          className="mb-14 md:mb-18"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p
            data-imagine-id="reviews-section-label"
            className="text-[#ffc000] text-xs tracking-[0.35em] uppercase font-semibold mb-3"
          >
            Client Testimonials
          </p>
          <h2
            data-imagine-id="reviews-section-heading"
            className="text-white text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-widest leading-none"
          >
            What Our Clients Say
          </h2>
          <div className="mt-4 w-20 h-[3px] bg-[#ffc000]" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">

          <motion.div
            variants={badgeVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex-shrink-0 w-full lg:w-64"
          >
            <div
              className="border border-[#ffc000] border-opacity-40 bg-[#0a0a0a] p-8 flex flex-col gap-5"
              data-imagine-id="reviews-badge-wrapper"
            >
              <div className="flex items-center gap-3 mb-1">
                <span
                  data-imagine-id="reviews-badge-google-label"
                  className="text-[#ffc000] text-xs tracking-[0.25em] uppercase font-bold"
                >
                  Google Reviews
                </span>
                <ExternalLinkIcon size={13} className="text-[#ffc000] opacity-70" />
              </div>

              <div className="flex items-end gap-3">
                <span
                  data-imagine-id="reviews-badge-rating-number"
                  className="text-[#ffc000] text-7xl font-black leading-none tracking-tight"
                >
                  4.9
                </span>
                <span
                  data-imagine-id="reviews-badge-rating-max"
                  className="text-white text-2xl font-light opacity-40 mb-3"
                >
                  /5
                </span>
              </div>

              <div className="flex gap-1" aria-label="Rating: 4.9 out of 5 stars">
                {STARS_DISPLAY.map((s) => (
                  <StarIcon
                    key={s}
                    size={18}
                    className="text-[#ffc000] fill-[#ffc000]"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <div className="w-full h-px bg-[#ffc000] opacity-20" />

              <div>
                <p
                  data-imagine-id="reviews-badge-count"
                  className="text-white text-2xl font-black tracking-wide"
                >
                  200+
                </p>
                <p
                  data-imagine-id="reviews-badge-count-label"
                  className="text-white text-xs tracking-[0.2em] uppercase opacity-50 mt-1"
                >
                  Verified Reviews
                </p>
              </div>

              <div>
                <p
                  data-imagine-id="reviews-badge-satisfaction"
                  className="text-white text-2xl font-black tracking-wide"
                >
                  100%
                </p>
                <p
                  data-imagine-id="reviews-badge-satisfaction-label"
                  className="text-white text-xs tracking-[0.2em] uppercase opacity-50 mt-1"
                >
                  Satisfaction Rate
                </p>
              </div>
            </div>
          </motion.div>

          <div className="flex-1 flex flex-col gap-8 min-w-0">

            <div
              className="relative overflow-hidden"
              style={{ minHeight: '320px' }}
              aria-live="polite"
              aria-atomic="true"
            >
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={review?.id}
                  custom={direction}
                  variants={cardVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0"
                >
                  <motion.div
                    variants={floatVariants}
                    animate="animate"
                    className="h-full"
                  >
                    <div
                      tabIndex={0}
                      className="h-full bg-[#0d0d0d] border border-[#ffc000] border-opacity-25 p-8 md:p-10 flex flex-col justify-between gap-6 outline-none focus-visible:shadow-[0_0_0_3px_#ffc000,0_0_30px_rgba(255,192,0,0.35)] transition-shadow duration-300"
                      aria-label={`Review by ${review?.name}`}
                    >
                      <div className="flex gap-1 mb-2">
                        {STARS_DISPLAY.map((s) => (
                          <StarIcon
                            key={s}
                            size={16}
                            className="text-[#ffc000] fill-[#ffc000]"
                            aria-hidden="true"
                          />
                        ))}
                        <span
                          data-imagine-id={`reviews-card-${review?.id}-rating-text`}
                          className="text-[#ffc000] text-xs font-bold ml-2 tracking-widest uppercase self-center"
                        >
                          5.0
                        </span>
                      </div>

                      <blockquote
                        data-imagine-id={`reviews-card-${review?.id}-quote`}
                        className="text-white text-lg md:text-xl leading-relaxed font-light flex-1"
                      >
                        &ldquo;{review?.quote}&rdquo;
                      </blockquote>

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-white border-opacity-10">
                        <div>
                          <p
                            data-imagine-id={`reviews-card-${review?.id}-name`}
                            className="text-[#ffc000] text-sm font-black tracking-[0.2em] uppercase"
                          >
                            {review?.name}
                          </p>
                          <p
                            data-imagine-id={`reviews-card-${review?.id}-date`}
                            className="text-white text-xs tracking-[0.15em] uppercase opacity-40 mt-0.5"
                          >
                            {review?.date}
                          </p>
                        </div>
                        <span
                          data-imagine-id={`reviews-card-${review?.id}-service`}
                          className="text-[10px] tracking-[0.25em] uppercase border border-[#ffc000] border-opacity-40 text-[#ffc000] px-3 py-1.5 self-start sm:self-auto"
                        >
                          {review?.service}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mt-2">

              <div className="flex gap-2" role="tablist" aria-label="Review navigation dots">
                {REVIEWS.map((_, idx) => (
                  <button
                    key={idx}
                    role="tab"
                    aria-selected={active === idx}
                    aria-label={`Go to review ${idx + 1}`}
                    onClick={() => handleDot(idx)}
                    className={`h-[3px] transition-all duration-400 outline-none focus-visible:ring-2 focus-visible:ring-[#ffc000] ${
                      active === idx
                        ? 'bg-[#ffc000] w-8'
                        : 'bg-white opacity-25 w-4 hover:opacity-50'
                    }`}
                  />
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  aria-label="Previous review"
                  className="w-11 h-11 border border-[#ffc000] border-opacity-40 text-[#ffc000] flex items-center justify-center hover:bg-[#ffc000] hover:text-black transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#ffc000]"
                >
                  <ChevronLeftIcon size={18} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next review"
                  className="w-11 h-11 border border-[#ffc000] border-opacity-40 text-[#ffc000] flex items-center justify-center hover:bg-[#ffc000] hover:text-black transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#ffc000]"
                >
                  <ChevronRightIcon size={18} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
