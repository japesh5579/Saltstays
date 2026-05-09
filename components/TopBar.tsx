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

export default function TopBar() {
  const { tier } = useBooking();
  return (
    <div className="topbar">
      <div className="topbar-left">
        <button className="icon-btn" aria-label="Back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <div className="logo">Salt<em>stayz</em></div>
      </div>
      <div className="topbar-right">
        <TierPill tier={tier} />
        {tier === 'guest' && <button className="login-btn">Log in</button>}
        <button className="icon-btn" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
  );
}
