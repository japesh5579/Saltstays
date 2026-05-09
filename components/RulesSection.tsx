'use client';
import { useBooking } from '@/lib/BookingContext';
import { TIERS } from '@/lib/data';

export default function RulesSection() {
  const { tier } = useBooking();
  const t = TIERS[tier];

  return (
    <div className="rules" id="rules-section">
      <div className="section-eyebrow">GOOD TO KNOW</div>
      <h2 className="section-heading">Hotel rules</h2>
      <details className="rule-item">
        <summary className="rule-summary">
          <span>Check-in &amp; check-out</span>
          <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
        </summary>
        <div className="rule-content">
          Standard check-in 2 PM · check-out 12 noon · Govt ID mandatory · ₹2,000 refundable deposit at check-in.
          {(t.earlyCheckin || t.lateCheckout) && (
            <div style={{ padding: '8px 10px', background: '#FFFBF0', borderRadius: 6, color: '#9a7820', fontSize: 11, marginTop: 6, borderLeft: '3px solid #A88830' }}>
              <strong style={{ fontWeight: 700 }}>Beyond {t.label}:</strong>{' '}
              {[t.earlyCheckin && 'Priority early check-in from 10 AM', t.lateCheckout && 'Priority late check-out till 2 PM'].filter(Boolean).join(' · ')}
            </div>
          )}
        </div>
      </details>
      <details className="rule-item">
        <summary className="rule-summary">
          <span>Cancellation policy</span>
          <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
        </summary>
        <div className="rule-content">Free cancellation up to 24hrs before check-in. Within 24hrs: 1 night charge. No-show: full forfeit. Refunds in 5–7 days.</div>
      </details>
      <details className="rule-item">
        <summary className="rule-summary">
          <span>Rules &amp; guest policy</span>
          <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
        </summary>
        <div className="rule-content">Unmarried couples welcome with ID. Non-smoking property. No pets. Pool hours 7 AM–10 PM, children must be accompanied. Extra bed ₹800/night. Children below 12 stay free.</div>
      </details>
    </div>
  );
}
