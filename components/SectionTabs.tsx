'use client';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
  window.scrollTo({ top, behavior: 'smooth' });
}

export default function SectionTabs() {
  return (
    <div className="section-tabs">
      <div className="section-tabs-inner">
        <a onClick={() => scrollToSection('photos-section')} className="section-tab">Photos</a>
        <a onClick={() => scrollToSection('amenities-section')} className="section-tab">Amenities</a>
        <a onClick={() => scrollToSection('rooms-section')} className="section-tab">Rooms</a>
        <a onClick={() => scrollToSection('reviews-section')} className="section-tab">Reviews</a>
        <a onClick={() => scrollToSection('location-section')} className="section-tab">Location</a>
        <a onClick={() => scrollToSection('why-book-direct-section')} className="section-tab">Why book direct</a>
        <a onClick={() => scrollToSection('rules-section')} className="section-tab">Hotel rules</a>
      </div>
    </div>
  );
}
