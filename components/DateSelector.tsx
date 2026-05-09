'use client';
import { useBooking } from '@/lib/BookingContext';
import { fmtISO, fmtSub, TODAY, addDays } from '@/lib/data';

interface Props {
  className?: string;
  rootClass?: string;
}

export default function DateSelector({ className = '', rootClass }: Props) {
  const { bookingDates, setCheckin, setCheckout, getNights } = useBooking();
  const nights = getNights();
  const nightsLabel = `${nights} night${nights > 1 ? 's' : ''}`;

  const handleCheckin = (val: string) => {
    if (!val) return;
    const [y, m, d] = val.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    date.setHours(0, 0, 0, 0);
    setCheckin(date);
  };

  const handleCheckout = (val: string) => {
    if (!val) return;
    const [y, m, d] = val.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    date.setHours(0, 0, 0, 0);
    setCheckout(date);
  };

  return (
    <div className={rootClass ?? `date-selector${className ? ' ' + className : ''}`}>
      <div className="date-row">
        <div className="date-field">
          <div className="date-label">CHECK-IN</div>
          <input
            type="date"
            value={fmtISO(bookingDates.checkin)}
            min={fmtISO(TODAY)}
            onChange={e => handleCheckin(e.target.value)}
          />
          <div className="date-sub">{fmtSub(bookingDates.checkin)}</div>
        </div>
        <div className="date-field">
          <div className="date-label">CHECK-OUT</div>
          <input
            type="date"
            value={fmtISO(bookingDates.checkout)}
            min={fmtISO(addDays(bookingDates.checkin, 1))}
            onChange={e => handleCheckout(e.target.value)}
          />
          <div className="date-sub">{fmtSub(bookingDates.checkout, nightsLabel)}</div>
        </div>
      </div>
    </div>
  );
}
