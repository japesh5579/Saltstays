'use client';
import { useBooking } from '@/lib/BookingContext';
import { TIERS } from '@/lib/data';

export default function BeyondBanner() {
  const { tier, openBeyondSheet } = useBooking();

  if (tier === 'guest') {
    return (
      <div className="beyond-banner tier-nudge">
        <div className="beyond-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>
        </div>
        <div className="beyond-copy">
          <div className="beyond-title">Unlock <em>Beyond</em> · first-booking offer</div>
          <div className="beyond-sub">Join free · get <strong>25% off up to ₹1,000</strong> on this stay</div>
        </div>
        <button className="beyond-cta" onClick={openBeyondSheet}>Join</button>
      </div>
    );
  }

  const t = TIERS[tier];
  const discPct = Math.round(t.discount * 100);
  const capText = t.discountCap ? `max ₹${t.discountCap}` : 'flat';

  return (
    <div className="beyond-banner tier-active">
      <div className="beyond-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>
      </div>
      <div className="beyond-copy">
        <div className="beyond-title">Welcome back · <em>Beyond {t.label}</em></div>
        <div className="beyond-sub">Your <strong>{discPct}% member discount</strong> ({capText}) is auto-applied</div>
      </div>
    </div>
  );
}
