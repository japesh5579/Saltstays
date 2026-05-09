'use client';
import { useBooking } from '@/lib/BookingContext';
import { INCLUSIONS_POPUP_DATA } from '@/lib/data';
import { useEffect } from 'react';

export default function InclusionsPopup() {
  const { inclPopup, closeInclPopup } = useBooking();
  const data = INCLUSIONS_POPUP_DATA[inclPopup.roomKey] || INCLUSIONS_POPUP_DATA['classic'];

  useEffect(() => {
    document.body.style.overflow = inclPopup.open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [inclPopup.open]);

  return (
    <div
      className={`incl-popup-overlay${inclPopup.open ? ' open' : ''}`}
      onClick={e => { if (e.target === e.currentTarget) closeInclPopup(); }}
    >
      <div className="incl-popup">
        <div className="incl-popup-handle"></div>
        <div className="incl-popup-head">
          <span className="incl-popup-title">{data?.title || 'Room Inclusions'}</span>
          <button className="incl-popup-close" onClick={closeInclPopup}>✕</button>
        </div>
        <div className="incl-popup-list">
          {(data?.items || []).map((item, i) => (
            <div key={i} className="incl-popup-item">
              <div className="incl-popup-icon">{item.icon}</div>
              <div>
                <div className="incl-popup-text">{item.label}</div>
                <div className="incl-popup-sub">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
