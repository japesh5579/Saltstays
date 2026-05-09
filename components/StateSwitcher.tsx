'use client';
import { useBooking } from '@/lib/BookingContext';
import { TierKey } from '@/lib/data';

export default function StateSwitcher() {
  const { tier, setTier, applyScenario } = useBooking();
  return (
    <div className="state-switcher">
      <div className="state-switcher-title">User state</div>
      <select value={tier} onChange={e => setTier(e.target.value as TierKey)}>
        <option value="guest">Guest (not logged in)</option>
        <option value="bronze">Beyond Vibe Check (7%, max ₹250)</option>
        <option value="silver">Beyond Hype (10%, max ₹300)</option>
        <option value="gold">Beyond Cult Fav (12%, max ₹400)</option>
        <option value="platinum">Beyond G.O.A.T (15% flat)</option>
      </select>
      <div className="scenario-block">
        <div className="state-switcher-title">Booking scenario</div>
        <select defaultValue="default" onChange={e => applyScenario(e.target.value)}>
          <option value="default">Default (1 night, 15 days out)</option>
          <option value="longstay">Long Stay (5 nights)</option>
          <option value="earlybird">Early Bird (45 days out)</option>
          <option value="lastminute">Last Minute (today)</option>
        </select>
      </div>
    </div>
  );
}
