import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { API_ENDPOINTS } from '../config/api.js';

const SERVICES = [
  { value: 'exterior-wash', label: 'Exterior Hand Wash & Dry' },
  { value: 'interior-deep-clean', label: 'Interior Deep Cleaning' },
  { value: 'paint-correction', label: 'Paint Correction & Polish' },
  { value: 'ceramic-coating', label: 'Ceramic Coating Application' },
  { value: 'full-detail', label: 'Full Detail — Inside & Out' },
];

const PACKAGES = [
  { value: 'silver', label: 'Silver — Essential Care' },
  { value: 'gold', label: 'Gold — Premium Protection' },
  { value: 'diamond', label: 'Diamond — Ultimate Concierge' },
];

const VEHICLE_TYPES = [
  { value: 'sedan', label: 'Sedan' },
  { value: 'suv', label: 'SUV / Crossover' },
  { value: 'coupe', label: 'Coupe / Sports Car' },
  { value: 'truck', label: 'Truck / Pickup' },
  { value: 'luxury', label: 'Luxury / Exotic' },
];

const INITIAL_FORM = {
  service: '',
  package: '',
  vehicleType: '',
  date: '',
  time: '',
  name: '',
  phone: '',
  email: '',
  notes: '',
};

const REQUIRED_FIELDS = ['service', 'package', 'vehicleType', 'date', 'time', 'name', 'phone'];

function validate(form) {
  const errors = {};
  REQUIRED_FIELDS.forEach((field) => {
    if (!form?.[field]?.trim?.() && !form?.[field]) {
      errors[field] = 'This field is required.';
    }
  });
  if (form?.phone && !/^[\d\s\+\-\(\)]{7,15}$/.test(form.phone)) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (form?.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }
  return errors;
}

export default function BookingFormSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const reviewsRef = useRef(null);

  const CheckCircleIcon = Icons['CheckCircle'] || Icons['HelpCircle'];
  const LoaderIcon = Icons['Loader2'] || Icons['HelpCircle'];
  const MessageCircleIcon = Icons['MessageCircle'] || Icons['HelpCircle'];
  const ShieldCheckIcon = Icons['ShieldCheck'] || Icons['HelpCircle'];
  const CalendarIcon = Icons['Calendar'] || Icons['HelpCircle'];
  const ClockIcon = Icons['Clock'] || Icons['HelpCircle'];
  const UserIcon = Icons['User'] || Icons['HelpCircle'];
  const PhoneIcon = Icons['Phone'] || Icons['HelpCircle'];
  const MailIcon = Icons['Mail'] || Icons['HelpCircle'];
  const CarIcon = Icons['Car'] || Icons['HelpCircle'];
  const FileTextIcon = Icons['FileText'] || Icons['HelpCircle'];
  const PackageIcon = Icons['Package'] || Icons['HelpCircle'];
  const WrenchIcon = Icons['Wrench'] || Icons['HelpCircle'];

  function handleChange(e) {
    const { name, value } = e.currentTarget;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setStatus('loading');

    try {
      await fetch(API_ENDPOINTS.POST_BOOKINGS(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: form?.service,
          package: form?.package,
          vehicle_type: form?.vehicleType,
          preferred_date: form?.date,
          preferred_time: form?.time,
          customer_name: form?.name,
          phone: form?.phone,
          email: form?.email,
          notes: form?.notes,
        }),
      });
    } catch (_) {
      // fallback silently — WhatsApp confirmation still proceeds
    }

    const message = [
      `*New Booking — Jimmy Auto Detailing Jind*`,
      `Name: ${form?.name}`,
      `Phone: ${form?.phone}`,
      `Email: ${form?.email || 'N/A'}`,
      `Service: ${SERVICES.find((s) => s.value === form?.service)?.label || form?.service}`,
      `Package: ${PACKAGES.find((p) => p.value === form?.package)?.label || form?.package}`,
      `Vehicle: ${VEHICLE_TYPES.find((v) => v.value === form?.vehicleType)?.label || form?.vehicleType}`,
      `Date: ${form?.date}`,
      `Time: ${form?.time}`,
      `Notes: ${form?.notes || 'None'}`,
    ].join('%0A');

    const waUrl = `https://wa.me/917015000000?text=${message}`;
    window.open(waUrl, '_blank');
    setStatus('success');
    setForm(INITIAL_FORM);

    setTimeout(() => {
      const reviewsSection = document.getElementById('reviews');
      reviewsSection?.scrollIntoView({ behavior: 'smooth' });
    }, 2200);
  }

  const inputBase =
    'w-full bg-black border border-[#ffc000]/40 text-white placeholder-white/30 px-4 py-4 text-sm font-light tracking-wide focus:outline-none focus:border-[#ffc000] focus:shadow-[0_0_0_1px_#ffc000] transition-all duration-200 appearance-none';
  const labelBase = 'block text-[#ffc000] text-xs font-semibold tracking-[0.2em] uppercase mb-2';
  const errorBase = 'mt-1 text-[#ffc000] text-xs tracking-wide';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section
      id="booking"
      className="relative w-full bg-black py-24 px-4 md:px-8 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-[#ffc000]/20" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-[#ffc000]/20" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{}}
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffc000" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#ffc000]/[0.03] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <p data-imagine-id="bookingformsection-eyebrow" className="text-[#ffc000] text-xs tracking-[0.4em] uppercase mb-4 font-semibold">
            Reserve Your Appointment
          </p>
          <h2 data-imagine-id="bookingformsection-heading" className="text-white text-4xl md:text-5xl font-bold tracking-[0.1em] uppercase leading-tight">
            Book & Confirm
          </h2>
          <div className="mx-auto mt-5 w-16 h-px bg-[#ffc000]" />
          <p data-imagine-id="bookingformsection-subheading" className="mt-6 text-white/50 text-sm tracking-wide max-w-md mx-auto">
            Complete the form below to secure your detailing session at Jimmy Auto Detailing Jind.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="border border-[#ffc000] bg-[#ffc000]/5 px-8 py-12 text-center"
            >
              <CheckCircleIcon className="mx-auto mb-6 text-[#ffc000]" size={48} strokeWidth={1.5} />
              <h3 data-imagine-id="bookingformsection-success-title" className="text-[#ffc000] text-2xl font-bold tracking-[0.15em] uppercase mb-3">
                Booking Sent Successfully
              </h3>
              <p data-imagine-id="bookingformsection-success-desc" className="text-white/60 text-sm tracking-wide">
                Your request has been forwarded via WhatsApp. Our team will confirm your appointment shortly.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-8 border border-[#ffc000]/50 text-[#ffc000] text-xs tracking-[0.25em] uppercase px-8 py-3 hover:bg-[#ffc000] hover:text-black transition-all duration-200"
                data-imagine-id="bookingformsection-success-btn"
              >
                Book Another
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="border border-[#ffc000]/20 bg-[#0a0a0a] shadow-[0_0_60px_rgba(255,192,0,0.06)] p-8 md:p-12"
              noValidate
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <motion.div variants={itemVariants}>
                  <label data-imagine-id="bookingformsection-label-service" htmlFor="service" className={labelBase}>
                    <span className="inline-flex items-center gap-2">
                      <WrenchIcon size={11} />
                      Service
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      id="service"
                      name="service"
                      value={form?.service}
                      onChange={handleChange}
                      className={`${inputBase} cursor-pointer`}
                      aria-label="Select service"
                    >
                      <option value="" disabled className="bg-black text-white/40">
                        Select a service
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s?.value} value={s?.value} className="bg-[#111] text-white">
                          {s?.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors?.service && (
                    <p className={errorBase} data-imagine-id="bookingformsection-error-service">
                      {errors.service}
                    </p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label data-imagine-id="bookingformsection-label-package" htmlFor="package" className={labelBase}>
                    <span className="inline-flex items-center gap-2">
                      <PackageIcon size={11} />
                      Package
                    </span>
                  </label>
                  <select
                    id="package"
                    name="package"
                    value={form?.package}
                    onChange={handleChange}
                    className={`${inputBase} cursor-pointer`}
                    aria-label="Select package"
                  >
                    <option value="" disabled className="bg-black text-white/40">
                      Select a package
                    </option>
                    {PACKAGES.map((p) => (
                      <option key={p?.value} value={p?.value} className="bg-[#111] text-white">
                        {p?.label}
                      </option>
                    ))}
                  </select>
                  {errors?.package && (
                    <p className={errorBase} data-imagine-id="bookingformsection-error-package">
                      {errors.package}
                    </p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label data-imagine-id="bookingformsection-label-vehicle" htmlFor="vehicleType" className={labelBase}>
                    <span className="inline-flex items-center gap-2">
                      <CarIcon size={11} />
                      Vehicle Type
                    </span>
                  </label>
                  <select
                    id="vehicleType"
                    name="vehicleType"
                    value={form?.vehicleType}
                    onChange={handleChange}
                    className={`${inputBase} cursor-pointer`}
                    aria-label="Select vehicle type"
                  >
                    <option value="" disabled className="bg-black text-white/40">
                      Select vehicle type
                    </option>
                    {VEHICLE_TYPES.map((v) => (
                      <option key={v?.value} value={v?.value} className="bg-[#111] text-white">
                        {v?.label}
                      </option>
                    ))}
                  </select>
                  {errors?.vehicleType && (
                    <p className={errorBase} data-imagine-id="bookingformsection-error-vehicle">
                      {errors.vehicleType}
                    </p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label data-imagine-id="bookingformsection-label-name" htmlFor="name" className={labelBase}>
                    <span className="inline-flex items-center gap-2">
                      <UserIcon size={11} />
                      Full Name
                    </span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form?.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputBase}
                    aria-label="Full name"
                  />
                  {errors?.name && (
                    <p className={errorBase} data-imagine-id="bookingformsection-error-name">
                      {errors.name}
                    </p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label data-imagine-id="bookingformsection-label-date" htmlFor="date" className={labelBase}>
                    <span className="inline-flex items-center gap-2">
                      <CalendarIcon size={11} />
                      Preferred Date
                    </span>
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={form?.date}
                    onChange={handleChange}
                    className={`${inputBase} [color-scheme:dark]`}
                    aria-label="Preferred date"
                  />
                  {errors?.date && (
                    <p className={errorBase} data-imagine-id="bookingformsection-error-date">
                      {errors.date}
                    </p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label data-imagine-id="bookingformsection-label-time" htmlFor="time" className={labelBase}>
                    <span className="inline-flex items-center gap-2">
                      <ClockIcon size={11} />
                      Preferred Time
                    </span>
                  </label>
                  <input
                    id="time"
                    name="time"
                    type="time"
                    value={form?.time}
                    onChange={handleChange}
                    className={`${inputBase} [color-scheme:dark]`}
                    aria-label="Preferred time"
                  />
                  {errors?.time && (
                    <p className={errorBase} data-imagine-id="bookingformsection-error-time">
                      {errors.time}
                    </p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label data-imagine-id="bookingformsection-label-phone" htmlFor="phone" className={labelBase}>
                    <span className="inline-flex items-center gap-2">
                      <PhoneIcon size={11} />
                      Phone Number
                    </span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form?.phone}
                    onChange={handleChange}
                    placeholder="+91 00000 00000"
                    className={inputBase}
                    aria-label="Phone number"
                  />
                  {errors?.phone && (
                    <p className={errorBase} data-imagine-id="bookingformsection-error-phone">
                      {errors.phone}
                    </p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label data-imagine-id="bookingformsection-label-email" htmlFor="email" className={labelBase}>
                    <span className="inline-flex items-center gap-2">
                      <MailIcon size={11} />
                      Email Address
                      <span className="text-white/30 text-xs normal-case tracking-normal font-normal">Optional</span>
                    </span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form?.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputBase}
                    aria-label="Email address"
                  />
                  {errors?.email && (
                    <p className={errorBase} data-imagine-id="bookingformsection-error-email">
                      {errors.email}
                    </p>
                  )}
                </motion.div>
              </div>

              <motion.div variants={itemVariants} className="mb-8">
                <label data-imagine-id="bookingformsection-label-notes" htmlFor="notes" className={labelBase}>
                  <span className="inline-flex items-center gap-2">
                    <FileTextIcon size={11} />
                    Additional Notes
                    <span className="text-white/30 text-xs normal-case tracking-normal font-normal">Optional</span>
                  </span>
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={form?.notes}
                  onChange={handleChange}
                  placeholder="Any special requests, vehicle condition, or specific concerns..."
                  rows={4}
                  className={`${inputBase} resize-none`}
                  aria-label="Additional notes"
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={status !== 'loading' ? { scale: 1.01, boxShadow: '0 0 32px rgba(255,192,0,0.35)' } : {}}
                  whileTap={status !== 'loading' ? { scale: 0.99 } : {}}
                  transition={{ duration: 0.15 }}
                  className="w-full bg-[#ffc000] text-black text-sm font-bold tracking-[0.3em] uppercase py-5 px-8 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 hover:bg-[#e6ac00]"
                  data-imagine-id="bookingformsection-submit-btn"
                  aria-label="Book and confirm via WhatsApp"
                >
                  {status === 'loading' ? (
                    <>
                      <LoaderIcon size={18} className="animate-spin" />
                      <span data-imagine-id="bookingformsection-loading-text">Processing...</span>
                    </>
                  ) : (
                    <>
                      <MessageCircleIcon size={18} />
                      <span data-imagine-id="bookingformsection-btn-text">Book & Confirm on WhatsApp</span>
                    </>
                  )}
                </motion.button>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-center"
              >
                <span className="flex items-center gap-2 text-white/30 text-xs tracking-wide">
                  <ShieldCheckIcon size={13} className="text-[#ffc000]/60" />
                  <span data-imagine-id="bookingformsection-privacy-note">
                    Your information is private and never shared.
                  </span>
                </span>
                <span className="hidden sm:block text-white/20 text-xs">·</span>
                <span data-imagine-id="bookingformsection-trust-note" className="text-white/30 text-xs tracking-wide">
                  Trusted by 500+ vehicle owners in Jind
                </span>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <div ref={reviewsRef} />
    </section>
  );
}
