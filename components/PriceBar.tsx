'use client';
import { useBooking } from '@/lib/BookingContext';
import { TIERS, formatINR } from '@/lib/data';
import BeyondSheet from './BeyondSheet';

export default function PriceBar() {
  const { tier, beyondStep, priceBarOpen, togglePriceBar, openBeyondSheet, getPricing } = useBooking();
  const pricing = getPricing();
  const { items, subtotal, strikeTotal, taxes, total, discountAmount, nights, deal } = pricing;
  const t = TIERS[tier];
  const sheetActive = beyondStep !== 'closed';

  const nightsTxt = `${nights} night${nights > 1 ? 's' : ''}`;
  const nRooms = items.length;

  const pbPills: { cls: string; label: string }[] = [];
  if (deal) {
    const meta: Record<string, { cls: string; label: string }> = {
      lastMinute: { cls: 'pill-last-min', label: `⚡ LAST MINUTE · ${Math.round(deal.pct * 100)}% OFF` },
      earlyBird:  { cls: 'pill-early-bird', label: `🐦 EARLY BIRD · ${Math.round(deal.pct * 100)}% OFF` },
      longStay:   { cls: 'pill-long-stay', label: `🌙 LONG STAY · ${Math.round(deal.pct * 100)}% OFF` },
    };
    if (meta[deal.key]) pbPills.push(meta[deal.key]);
  }
  if (tier !== 'guest') pbPills.push({ cls: 'pill-beyond', label: `✦ BEYOND ${t.label.toUpperCase()} · ${Math.round(t.discount * 100)}% OFF` });
  pbPills.push({ cls: 'pill-direct', label: 'DIRECT · 7% OFF' });

  let noteHTML: React.ReactNode;
  let actionSlot: React.ReactNode;

  if (items.length === 0) {
    noteHTML = 'Tap "Select room" to begin';
    actionSlot = <button className="book-btn" disabled style={{ opacity: 0.4 }}>Book now</button>;
  } else if (tier === 'guest') {
    const directDisc = Math.round(subtotal * 0.07);
    const beyondDisc = Math.min(Math.round(subtotal * 0.25), 1000 * nights);
    const directTotal = subtotal + taxes - directDisc;
    const beyondTotal = subtotal + taxes - beyondDisc;
    const beyondSavings = directTotal - beyondTotal;
    noteHTML = <>Save <strong style={{ color: '#E55A00' }}>{formatINR(beyondSavings)} more</strong> with <em style={{ fontFamily: "'Lemon/Milk','Bebas Neue',Impact,sans-serif", fontStyle: 'italic', color: '#5B1FE0', fontWeight: 600 }}>Beyond</em> →</>;
    actionSlot = (
      <div className="cta-dual">
        <button className="cta-btn cta-direct" onClick={() => alert('→ Proceeding without Beyond (7% direct discount)\n\nIn production: routes to checkout.')}>
          <span className="cta-label">Book Now</span>
          <span className="cta-price">{formatINR(directTotal)}</span>
        </button>
        <button className="cta-btn cta-beyond" onClick={openBeyondSheet}>
          <span className="cta-label">With <em>Beyond</em></span>
          <span className="cta-price">{formatINR(beyondTotal)}</span>
        </button>
      </div>
    );
  } else {
    const pct = Math.round(t.cashback * 100);
    noteHTML = t.beyondBreakfast ? `${pct}% F&B cashback · breakfast complimentary` : `${pct}% F&B cashback · free cancellation · 2× upgrades`;
    actionSlot = (
      <div className="cta-dual">
        <button className="cta-btn cta-direct" onClick={() => alert('→ Proceeding to checkout\n\nIn production: routes to payment with Beyond member discount.')}>
          <span className="cta-label">Book Now</span>
          <span className="cta-price">{formatINR(total)}</span>
        </button>
        <button className="cta-btn cta-beyond" onClick={openBeyondSheet}>
          <span className="cta-label">Your <em>Beyond</em></span>
          <span className="cta-price">Perks →</span>
        </button>
      </div>
    );
  }

  // Build expanded breakdown
  const expandedLines: React.ReactNode[] = [];
  items.forEach((it, i) => {
    const roomLabel = (pricing.items.filter(x => x.room.key === it.room.key).length > 1) ? `${it.room.name} #${it.idx + 1}` : it.room.name;
    expandedLines.push(<div key={`r${i}`} className="price-line"><span className="price-line-label">{roomLabel} × {nightsTxt}</span><span className="price-line-val">{formatINR(it.roomTotalBase)}</span></div>);
    if (it.dealDiscount > 0 && deal) {
      expandedLines.push(<div key={`d${i}`} className={`price-line deal-line ${deal.cls}`}><span className="price-line-label" style={{ paddingLeft: 10 }}>↳ {deal.emoji} {deal.label} ({Math.round(deal.pct * 100)}% off)</span><span className="price-line-val">− {formatINR(it.dealDiscount)}</span></div>);
    }
    if (it.inst.meal === 'breakfast' && it.mealTotal > 0) expandedLines.push(<div key={`m${i}`} className="price-line"><span className="price-line-label" style={{ paddingLeft: 10 }}>↳ Breakfast × {nightsTxt}</span><span className="price-line-val">+ {formatINR(it.mealTotal)}</span></div>);
    if (it.inst.meal === 'breakfast' && it.mealTotal === 0 && (tier === 'gold' || tier === 'platinum')) expandedLines.push(<div key={`m${i}`} className="price-line"><span className="price-line-label" style={{ paddingLeft: 10 }}>↳ Breakfast · Beyond perk</span><span className="price-line-val" style={{ color: '#9a7820' }}>₹0</span></div>);
    if (it.inst.meal === 'bf-lunch') expandedLines.push(<div key={`m${i}`} className="price-line"><span className="price-line-label" style={{ paddingLeft: 10 }}>↳ Breakfast + lunch × {nightsTxt}</span><span className="price-line-val">+ {formatINR(it.mealTotal)}</span></div>);
    if (it.inst.meal === 'room-only-cp') expandedLines.push(<div key={`m${i}`} className="price-line"><span className="price-line-label" style={{ paddingLeft: 10 }}>↳ 🎁 Breakfast complimentary</span><span className="price-line-val" style={{ color: '#9BC81E', fontWeight: 600 }}>FREE</span></div>);
    if (it.inst.meal === 'breakfast-map') { expandedLines.push(<div key={`m${i}a`} className="price-line"><span className="price-line-label" style={{ paddingLeft: 10 }}>↳ Breakfast × {nightsTxt}</span><span className="price-line-val">+ {formatINR(it.mealTotal)}</span></div>); expandedLines.push(<div key={`m${i}b`} className="price-line"><span className="price-line-label" style={{ paddingLeft: 10 }}>↳ 🎁 Lunch / Dinner complimentary</span><span className="price-line-val" style={{ color: '#9BC81E', fontWeight: 600 }}>FREE</span></div>); }
  });

  expandedLines.push(<div key="taxes" className="price-line"><span className="price-line-label">Taxes & fees (18%)</span><span className="price-line-val">{formatINR(taxes)}</span></div>);

  if (tier === 'guest' && items.length > 0) {
    const directDisc = Math.round(subtotal * 0.07);
    const beyondDisc2 = Math.min(Math.round(subtotal * 0.25), 1000 * nights);
    const beyondExtra = beyondDisc2 - directDisc;
    expandedLines.push(
      <div key="disc" className="price-line discount"><span className="price-line-label">Direct booking discount (7% off)</span><span className="price-line-val">− {formatINR(directDisc)}</span></div>,
      <div key="beyond-disc" className="price-line beyond-disc"><span className="price-line-label"><em style={{ fontFamily: "'Lemon/Milk','Bebas Neue',Impact,sans-serif" }}>Beyond</em> · save {formatINR(beyondExtra)} more (free join)</span><span className="price-line-val" style={{ opacity: 0.7 }}>optional</span></div>
    );
  } else if (tier !== 'guest' && items.length > 0) {
    const discPct = Math.round(t.discount * 100);
    const capScaled = t.discountCap ? t.discountCap * nights : null;
    const capText = capScaled ? `max ₹${capScaled.toLocaleString('en-IN')}` : 'flat';
    expandedLines.push(<div key="member-disc" className="price-line beyond-disc"><span className="price-line-label">Beyond {t.label} ({discPct}% off, {capText})</span><span className="price-line-val">− {formatINR(discountAmount)}</span></div>);
  }

  expandedLines.push(
    <div key="total" className="price-line total"><span className="price-line-label">Total payable</span><span className="price-line-val">{formatINR(total)}</span></div>,
    <div key="note" className="pb-web-only-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>Saltstayz Direct-Only Price · Exclusive to saltstayz.com</div>
  );

  const barClass = [
    'price-bar',
    items.length > 0 ? 'guest-dual' : '',
    priceBarOpen ? 'open' : '',
    sheetActive ? 'sheet-active' : '',
  ].filter(Boolean).join(' ');

  return (
    <div id="price-bar" className={barClass}>
      {priceBarOpen && !sheetActive && (
        <div className="price-bar-expanded" id="price-bar-expanded">
          {items.length === 0
            ? <div style={{ padding: '10px 0', fontSize: 12, color: '#9a9a96', textAlign: 'center' }}>No rooms selected yet</div>
            : expandedLines}
        </div>
      )}
      {sheetActive && <BeyondSheet />}
      {!sheetActive && (
        <div className="price-bar-collapsed" id="price-bar-collapsed">
          <div className="price-summary" onClick={togglePriceBar}>
            <div className="pb-pills-row">
              {items.length === 0
                ? <span className="price-pill pill-direct" style={{ opacity: 0.5 }}>Select a room</span>
                : pbPills.map((p, i) => <span key={i} className={`price-pill ${p.cls}`}>{p.label}</span>)}
            </div>
            <div className="price-total-row">
              {items.length > 0 && <span className="price-strike">{formatINR(strikeTotal + taxes)}</span>}
              <span className="price-total">{items.length > 0 ? formatINR(total) : '₹0'}</span>
              <svg className="chev-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>
            <div className="price-nights">{items.length > 0 ? `total · ${nightsTxt} · ${nRooms} room${nRooms > 1 ? 's' : ''}` : ''}</div>
            <div className="price-bottom-note">{noteHTML}</div>
          </div>
          <div id="pb-action-slot">{actionSlot}</div>
        </div>
      )}
    </div>
  );
}
