import { lazy, Suspense, useState } from 'react';
import PreloaderCinematic from '../components/PreloaderCinematic';
import HeaderNavbar from '../components/HeaderNavbar';
import HeroSection from '../components/HeroSection';
import StatsCounterStrip from '../components/StatsCounterStrip';
import ServicesGrid from '../components/ServicesGrid';
import PackagesPricingSection from '../components/PackagesPricingSection';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import GalleryMasonryGrid from '../components/GalleryMasonryGrid';
import ReviewsTestimonialsCarousel from '../components/ReviewsTestimonialsCarousel';
import BookingFormSection from '../components/BookingFormSection';
import ContactSection from '../components/ContactSection';
import FloatingDockMobile from '../components/FloatingDockMobile';
import FloatingChatbotWidget from '../components/FloatingChatbotWidget';
import FooterSection from '../components/FooterSection';

export default function Home() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const handleBookingOpen = () => {
    const section = document.getElementById('booking');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setBookingModalOpen(true);
  };

  return (
    <div className="relative w-full min-h-screen bg-black overflow-x-hidden">
      <PreloaderCinematic />
      <HeaderNavbar />
      <main id="main-content">
        <HeroSection onBookingOpen={handleBookingOpen} />
        <StatsCounterStrip />
        <ServicesGrid />
        <PackagesPricingSection />
        <BeforeAfterSlider />
        <GalleryMasonryGrid />
        <ReviewsTestimonialsCarousel />
        <BookingFormSection />
        <ContactSection />
      </main>
      <FooterSection />
      <FloatingDockMobile isModalOpen={bookingModalOpen} />
      <FloatingChatbotWidget />
    </div>
  );
}
