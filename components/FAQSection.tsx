'use client';
import { useState } from 'react';

const FAQS = [
  { q: 'What is the cancellation policy?', a: 'Free cancellation up to 24 hours before check-in. Within 24 hours, a one-night charge applies. No-shows forfeit the full booking. Refunds process in 5–7 business days.' },
  { q: 'Is breakfast included?', a: 'Vibe Check and Hype Beyond members can add breakfast at ₹200 per person. Cult Fav and G.O.A.T members enjoy complimentary breakfast for two. Non-Beyond guests pay ₹250 per person.' },
  { q: 'What is the Beyond loyalty program?', a: "Beyond is Saltstayz's free loyalty program with four tiers — Vibe Check, Hype, Cult Fav, and G.O.A.T. Members unlock room discounts, F&B cashback, free upgrades, priority check-in/check-out, and complimentary breakfast at higher tiers." },
  { q: 'Can I get early check-in or late check-out?', a: 'Cult Fav and G.O.A.T Beyond members enjoy priority early check-in (from 12 PM) and late check-out (until 2 PM), subject to availability. Hype members get priority late check-out only. Other guests can request these for a small fee.' },
  { q: 'Are unmarried couples welcome?', a: 'Yes, absolutely. We welcome all guests with a valid government-issued photo ID at check-in. Both guests must carry ID.' },
  { q: 'Can children stay in the room?', a: 'Children under 12 stay free when using existing bedding. Extra bed available at ₹800/night. Children\'s meals are available at the restaurant.' },
  { q: 'Is parking available?', a: 'Complimentary self-parking is available for all guests. Valet parking is available on request at no additional charge.' },
  { q: 'How do I redeem my F&B cashback?', a: 'F&B cashback is credited to your Beyond account after checkout and can be redeemed on food and beverage purchases during any future stay at any Saltstayz property. Cashback never expires.' },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq-section" id="faq-section">
      <div className="section-eyebrow">FREQUENTLY ASKED</div>
      <h2 className="section-heading">Common questions</h2>
      <div className="faq-list">
        {FAQS.map((faq, i) => (
          <div key={i} className={`faq-item${open === i ? ' open' : ''}`}>
            <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
              <span>{faq.q}</span>
              <svg className="faq-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </button>
            <div className="faq-a">{faq.a}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
