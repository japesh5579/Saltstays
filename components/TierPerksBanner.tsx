'use client';
import { useBooking } from '@/lib/BookingContext';
import { TIERS } from '@/lib/data';

export default function TierPerksBanner() {
  const { tier } = useBooking();
  if (tier === 'guest') return null;
  const t = TIERS[tier];

  const perks = [];
  if (t.upgradesTotal > 0) perks.push({ label: 'Complimentary upgrade', sub: `${t.upgradesLeft} of ${t.upgradesTotal} left this year`, icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 11l5-5 5 5M7 17l5-5 5 5"/></svg>, highlight: true });
  if (t.cashback > 0) perks.push({ label: `${Math.round(t.cashback * 100)}% cashback on stay`, sub: 'Redeem on F&B during your stay', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/></svg>, highlight: false });
  if (t.beyondBreakfast) perks.push({ label: 'Breakfast complimentary', sub: 'All stays · worth ₹400/day', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>, highlight: false });
  if (t.earlyCheckin) perks.push({ label: 'Priority early check-in', sub: 'From 10 AM', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, highlight: false });
  if (t.lateCheckout) perks.push({ label: 'Priority late check-out', sub: 'Till 2 PM', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, highlight: false });

  return (
    <div className="tier-perks">
      <div className="tier-perks-header">
        <span className="tier-perks-header-icon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>
        </span>
        <span className="tier-perks-title">Your <em>Beyond {t.label}</em> perks unlocked</span>
      </div>
      <div className="tier-perks-grid">
        {perks.map((p, i) => (
          <div key={i} className={`perk-item${p.highlight && t.upgradesTotal >= 5 ? ' full-width' : ''}`}>
            <span className="perk-icon">{p.icon}</span>
            <div className="perk-text">
              <div className="perk-label">
                {p.label}
                {p.highlight && <span className="perk-count-pill">{t.upgradesLeft} left</span>}
              </div>
              <div className="perk-sub">{p.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
