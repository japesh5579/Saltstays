'use client';
import { useBooking } from '@/lib/BookingContext';
import { ROOMS, TIERS, formatINR } from '@/lib/data';
import { useRef, useCallback } from 'react';

function RoomInstance({ roomKey, idx }: { roomKey: string; idx: number }) {
  const { tier, selections, setMeal, setGuest, isMealUpgradeActive, getActiveDeal } = useBooking();
  const inst = selections[roomKey][idx];
  const room = ROOMS.find(r => r.key === roomKey)!;
  const upgradeActive = isMealUpgradeActive();
  const deal = getActiveDeal();
  const showHeader = selections[roomKey].length > 1;
  const t = TIERS[tier];

  let triggerLabel = '';
  if (upgradeActive) {
    if (deal) triggerLabel = `${deal.label} DEAL`;
    else triggerLabel = `BEYOND ${t.label.toUpperCase()} PERK`;
  }

  const meal = (() => {
    let m = inst.meal;
    if (upgradeActive) {
      if (m === 'room-only') m = 'room-only-cp';
      else if (m === 'breakfast') m = 'breakfast-map';
      else if (m === 'bf-lunch') m = 'breakfast-map';
    } else {
      if (m === 'room-only-cp') m = 'room-only';
      else if (m === 'breakfast-map') m = 'breakfast';
    }
    return m;
  })();

  return (
    <div className="room-instance">
      {showHeader && <div className="room-instance-header">{room.name} #{idx + 1}</div>}
      <div className="expanded-label">MEAL PLAN</div>
      <div className="meal-options">
        {upgradeActive ? (
          <>
            <div className={`meal-option upgrade${meal === 'room-only-cp' ? ' active' : ''}`} onClick={() => setMeal(roomKey, idx, 'room-only-cp')}>
              <div className="meal-left">
                <span className="radio"></span>
                <span className="meal-label">Room Only<span className="meal-comp-line"><span className="gift-icon">🎁</span>Get Breakfast complimentary</span></span>
              </div>
              <div className="meal-price">+ ₹0<span className="comp-tag">{triggerLabel}</span></div>
            </div>
            <div className={`meal-option upgrade${meal === 'breakfast-map' ? ' active' : ''}`} onClick={() => setMeal(roomKey, idx, 'breakfast-map')}>
              <div className="meal-left">
                <span className="radio"></span>
                <span className="meal-label">With Breakfast<span className="meal-comp-line"><span className="gift-icon">🎁</span>Get Lunch / Dinner complimentary</span></span>
              </div>
              <div className="meal-price">+ ₹400<span className="comp-tag">{triggerLabel}</span></div>
            </div>
          </>
        ) : (
          <>
            <div className={`meal-option${meal === 'room-only' ? ' active' : ''}`} onClick={() => setMeal(roomKey, idx, 'room-only')}>
              <div className="meal-left"><span className="radio"></span><span className="meal-label">Room only</span></div>
              <div className="meal-price">₹0</div>
            </div>
            <div className={`meal-option${meal === 'breakfast' ? ' active' : ''}`} onClick={() => setMeal(roomKey, idx, 'breakfast')}>
              <div className="meal-left">
                <span className="radio"></span>
                <span className="meal-label">With breakfast{(tier === 'bronze') && <span className="meal-badge">MEMBER RATE</span>}</span>
              </div>
              <div className="meal-price">
                {t.beyondBreakfast ? <><span className="strike">₹200</span>₹0<span className="free-note">Beyond complimentary</span></> : '+ ₹200'}
              </div>
            </div>
            <div className={`meal-option${meal === 'bf-lunch' ? ' active' : ''}`} onClick={() => setMeal(roomKey, idx, 'bf-lunch')}>
              <div className="meal-left"><span className="radio"></span><span className="meal-label">Breakfast + lunch</span></div>
              <div className="meal-price">+ ₹650</div>
            </div>
          </>
        )}
      </div>
      <div className="expanded-label">GUESTS IN THIS ROOM</div>
      <div className="guest-counters">
        <div className="guest-row">
          <div><div className="guest-label">Adults</div><div className="guest-age">Age 13+</div></div>
          <div className="counter">
            <button className={`counter-btn${inst.adults > 1 ? ' active' : ''}`} disabled={inst.adults <= 1} onClick={() => setGuest(roomKey, idx, 'adults', -1)}>−</button>
            <span className="counter-val">{inst.adults}</span>
            <button className={`counter-btn${inst.adults < room.maxAdults ? ' active' : ''}`} disabled={inst.adults >= room.maxAdults} onClick={() => setGuest(roomKey, idx, 'adults', 1)}>+</button>
          </div>
        </div>
        <div className="guest-row">
          <div><div className="guest-label">Children</div><div className="guest-age">Below 12 · stay free</div></div>
          <div className="counter">
            <button className={`counter-btn${inst.children > 0 ? ' active' : ''}`} disabled={inst.children <= 0} onClick={() => setGuest(roomKey, idx, 'children', -1)}>−</button>
            <span className="counter-val">{inst.children}</span>
            <button className={`counter-btn${inst.children < room.maxChildren ? ' active' : ''}`} disabled={inst.children >= room.maxChildren} onClick={() => setGuest(roomKey, idx, 'children', 1)}>+</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoomCard({ roomKey }: { roomKey: string }) {
  const { tier, selections, claimedUpgrades, selectRoom, changeRoomCount, claimUpgrade, revertUpgrade, openInclPopup, getActiveDeal } = useBooking();
  const cardRef = useRef<HTMLDivElement>(null);
  const room = ROOMS.find(r => r.key === roomKey)!;
  const count = (selections[roomKey] || []).length;
  const isSel = count > 0;
  const deal = getActiveDeal();
  const t = TIERS[tier];

  const getUpgradeTarget = () => {
    if (t.upgradesLeft === 0) return null;
    if (roomKey === 'classic') return ROOMS.find(r => r.key === 'deluxe') || null;
    if (roomKey === 'deluxe' || roomKey === 'twin') return ROOMS.find(r => r.key === 'suite') || null;
    return null;
  };

  const upgradeTarget = getUpgradeTarget();
  const anyClaimed = isSel && (selections[roomKey] || []).some((_, i) => claimedUpgrades[`${roomKey}-${i}`]);
  const displayRoom = anyClaimed && upgradeTarget ? upgradeTarget : room;

  const hasClassic = (selections['classic'] || []).length > 0;
  const hasDeluxe = (selections['deluxe'] || []).length > 0 || (selections['twin'] || []).length > 0;
  const showUpgradeRibbon = t.upgradesLeft > 0 && (
    (roomKey === 'deluxe' && hasClassic) ||
    (roomKey === 'twin' && hasClassic) ||
    (roomKey === 'suite' && (hasClassic || hasDeluxe))
  );

  const stockBadgeClass = room.stockWarnLabel && room.stock <= 1 ? 'low' : '';

  const cardPills: { cls: string; label: string }[] = [];
  if (deal) {
    const meta: Record<string, { cls: string; label: string }> = {
      lastMinute: { cls: 'pill-last-min', label: `⚡ LAST MINUTE · ${Math.round(deal.pct * 100)}% OFF` },
      earlyBird:  { cls: 'pill-early-bird', label: `🐦 EARLY BIRD · ${Math.round(deal.pct * 100)}% OFF` },
      longStay:   { cls: 'pill-long-stay', label: `🌙 LONG STAY · ${Math.round(deal.pct * 100)}% OFF` },
    };
    if (meta[deal.key]) cardPills.push(meta[deal.key]);
  }
  if (tier !== 'guest') cardPills.push({ cls: 'pill-beyond', label: `✦ BEYOND ${t.label.toUpperCase()} · ${Math.round(t.discount * 100)}% OFF` });
  cardPills.push({ cls: 'pill-direct', label: '🔒 DIRECT ONLY · 7% OFF' });

  const handleClaimUpgrade = useCallback(() => {
    if (cardRef.current) {
      cardRef.current.classList.add('flipping');
      cardRef.current.addEventListener('animationend', () => cardRef.current?.classList.remove('flipping'), { once: true });
    }
    setTimeout(() => claimUpgrade(roomKey), 240);
  }, [roomKey, claimUpgrade]);

  const handleRevertUpgrade = useCallback(() => {
    if (cardRef.current) {
      cardRef.current.classList.add('flipping-back');
      cardRef.current.addEventListener('animationend', () => cardRef.current?.classList.remove('flipping-back'), { once: true });
    }
    setTimeout(() => revertUpgrade(roomKey), 240);
  }, [roomKey, revertUpgrade]);

  return (
    <div ref={cardRef} className={`room-card${isSel ? ' selected' : ''}`} data-room={roomKey}>
      <div className="room-img" style={{ backgroundImage: `url('${displayRoom.image}')` }}>
        <span className={`room-tier-badge${displayRoom.tierClass ? ` ${displayRoom.tierClass}` : ''}`}>{displayRoom.tier}</span>
        {room.stockWarnLabel && !anyClaimed && <span className={`room-stock-badge${stockBadgeClass ? ` ${stockBadgeClass}` : ''}`}>{room.stockWarnLabel}</span>}
        {showUpgradeRibbon && (
          <span className="upgrade-ribbon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 11l5-5 5 5"/></svg>
            Free upgrade
          </span>
        )}
      </div>
      <div className="room-body">
        <div className="room-head">
          <div>
            <div className="room-name">
              {anyClaimed ? displayRoom.name : room.name}
              {anyClaimed && <span className="upgrade-active-badge">✦ UPGRADED</span>}
            </div>
            <div className="room-specs">{anyClaimed ? displayRoom.specs : room.specs} · up to {room.maxGuests} guests</div>
          </div>
          <div className="room-price">
            <div className="room-price-strike">{formatINR(room.strikePrice)}</div>
            <div className="room-price-main">{formatINR(room.basePrice)}</div>
            <div className="room-price-sub">+ taxes · per night</div>
            <div className="room-price-pills">
              {cardPills.map((p, i) => <span key={i} className={`price-pill ${p.cls}`}>{p.label}</span>)}
            </div>
          </div>
        </div>
        <div className="room-features">
          {(anyClaimed ? displayRoom.features : room.features).map((f, i) => <span key={i} className="feature-chip">{f}</span>)}
        </div>
        <div className="room-inclusions-row">
          <div className="room-inclusions"><strong>✓</strong> {anyClaimed ? displayRoom.inclusions : room.inclusions}</div>
          <button className="incl-info-btn" onClick={e => { e.stopPropagation(); openInclPopup(anyClaimed ? displayRoom.key : room.key); }}>i</button>
        </div>

        {/* EXPANDED SECTION */}
        <div className="room-expanded">
          {/* Upgrade offer bar */}
          {upgradeTarget && isSel && !anyClaimed && (
            <div className="upgrade-congrats-bar">
              <div className="upgrade-congrats-icon">🎉</div>
              <div className="upgrade-congrats-copy">
                <div className="upgrade-congrats-title">Congratulations! Free Room Upgrade</div>
                <div className="upgrade-congrats-sub">You&apos;re eligible for a complimentary upgrade to <strong style={{ color: '#fff' }}>{upgradeTarget.name}</strong> — at the same price.</div>
              </div>
              <button className="upgrade-claim-btn" onClick={handleClaimUpgrade}>Claim Now</button>
            </div>
          )}
          {upgradeTarget && isSel && anyClaimed && (
            <div className="upgrade-flipback-bar">
              <div className="upgrade-flipback-text">
                ✦ Now showing: {displayRoom.name}
                <span>Same price · your Beyond perk · tap to revert</span>
              </div>
              <button className="upgrade-flipback-btn" onClick={handleRevertUpgrade}>Revert ↩</button>
            </div>
          )}

          {/* Room count */}
          <div className="room-count-selector">
            <div>
              <div className="rc-label">{displayRoom.name}s selected</div>
              <div className="rc-sub">Max {room.stock} of this category available</div>
            </div>
            <div className="counter">
              <button className={`counter-btn${count > 0 ? ' active' : ''}`} disabled={count <= 0} onClick={() => changeRoomCount(roomKey, -1)}>−</button>
              <span className="counter-val">{count}</span>
              <button className="counter-btn active" onClick={() => changeRoomCount(roomKey, 1)}>+</button>
            </div>
          </div>

          {/* Room instances */}
          <div className="expanded-label">CONFIGURE YOUR ROOM{count > 1 ? 'S' : ''}</div>
          {(selections[roomKey] || []).map((_, idx) => (
            <RoomInstance key={idx} roomKey={roomKey} idx={idx} />
          ))}
        </div>

        {!isSel && <button className="room-select-btn" onClick={() => selectRoom(roomKey)}>Select room</button>}
      </div>
    </div>
  );
}

export default function RoomsSection() {
  return (
    <div className="rooms" id="rooms-section">
      <div className="section-eyebrow">CHOOSE YOUR ROOM</div>
      <h2 className="section-heading">Room categories</h2>
      {ROOMS.map(room => <RoomCard key={room.key} roomKey={room.key} />)}
    </div>
  );
}
