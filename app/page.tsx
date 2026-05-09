'use client';
import { BookingProvider } from '@/lib/BookingContext';
import StateSwitcher from '@/components/StateSwitcher';
import DesktopNav from '@/components/DesktopNav';
import TopBar from '@/components/TopBar';
import HotelHeader from '@/components/HotelHeader';
import SectionTabs from '@/components/SectionTabs';
import DateSelector from '@/components/DateSelector';
import PhotoGallery from '@/components/PhotoGallery';
import BeyondBanner from '@/components/BeyondBanner';
import TierPerksBanner from '@/components/TierPerksBanner';
import AmenitiesSection from '@/components/AmenitiesSection';
import RoomsSection from '@/components/RoomsSection';
import WhyBookDirect from '@/components/WhyBookDirect';
import ReviewsSection from '@/components/ReviewsSection';
import LocationSection from '@/components/LocationSection';
import RulesSection from '@/components/RulesSection';
import HelpSection from '@/components/HelpSection';
import FAQSection from '@/components/FAQSection';
import MoreProperties from '@/components/MoreProperties';
import Footer from '@/components/Footer';
import PriceBar from '@/components/PriceBar';
import InclusionsPopup from '@/components/InclusionsPopup';

export default function Home() {
  return (
    <BookingProvider>
      <StateSwitcher />
      <div className="app">
        <DesktopNav />
        <TopBar />
        <HotelHeader />
        <SectionTabs />

        {/* Mobile-only date selector — hidden on desktop via CSS */}
        <DateSelector className="mobile-date" />

        <div className="desktop-layout">
          <div className="desktop-main">
            <PhotoGallery />
            <BeyondBanner />
            <TierPerksBanner />
            <AmenitiesSection />
            <RoomsSection />
            <WhyBookDirect />
            <ReviewsSection />
            <LocationSection />
            <RulesSection />
            <HelpSection />
            <FAQSection />
            <MoreProperties />
            <Footer />
          </div>

          {/* Desktop sticky rail */}
          <aside className="desktop-rail">
            <DateSelector rootClass="rail-date-card" />
            <PriceBar />
          </aside>
        </div>
      </div>

      {/* Mobile fixed price bar — outside .app so fixed positioning always works */}
      <div className="mobile-pb-slot">
        <PriceBar />
      </div>

      <InclusionsPopup />
    </BookingProvider>
  );
}
