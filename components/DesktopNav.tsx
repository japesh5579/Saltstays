'use client';
import { useBooking } from '@/lib/BookingContext';
import { TIERS, TierKey } from '@/lib/data';

function TierPill({ tier }: { tier: TierKey }) {
  if (tier === 'guest') return null;
  const t = TIERS[tier];
  return (
    <span className={`tier-pill tier-${tier}`}>
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>
      {t.label}
    </span>
  );
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
  window.scrollTo({ top, behavior: 'smooth' });
}

export default function DesktopNav() {
  const { tier } = useBooking();
  return (
    <nav className="desktop-nav">
      <div className="desktop-nav-inner">
        <div className="desktop-nav-logo">Salt<em>stayz</em></div>
        <div className="desktop-nav-links">
          <a>Cities</a>
          <a>Hotels</a>
          <a>Restaurants</a>
          <a>Banquets</a>
          <a className="nav-beyond">Beyond <em>Loyalty</em></a>
        </div>
        <div className="desktop-nav-actions">
          <TierPill tier={tier} />
          {tier === 'guest' && <button className="login-btn">Log in</button>}
          <button className="book-btn-nav" onClick={() => scrollToSection('rooms-section')}>Book now</button>
        </div>
      </div>
    </nav>
  );
}
