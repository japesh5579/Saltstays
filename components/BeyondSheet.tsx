'use client';
import { useBooking } from '@/lib/BookingContext';
import { formatINR } from '@/lib/data';
import { useRef, useState, useEffect } from 'react';

export default function BeyondSheet() {
  const { beyondStep, beyondMobile, resendTimer, setResendTimer, closeBeyondSheet, submitMobile, submitOtp, completeBeyondFlow, skipBeyond, getPricing } = useBooking();
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const mobileRef = useRef<HTMLInputElement>(null);

  const pricing = getPricing();
  const beyondDisc = Math.min(Math.round(pricing.subtotal * 0.25), 1000);

  useEffect(() => {
    if (beyondStep === 'mobile') {
      setTimeout(() => mobileRef.current?.focus(), 280);
    }
    if (beyondStep === 'otp') {
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    }
  }, [beyondStep]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const interval = setInterval(() => {
      setResendTimer(prev => {
        if (prev <= 1) { clearInterval(interval); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [resendTimer, setResendTimer]);

  if (beyondStep === 'closed') return null;

  const handleOtpChange = (val: string, idx: number) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[idx] = digit;
    setOtp(newOtp);
    if (digit && idx < 5) otpRefs.current[idx + 1]?.focus();
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      const newOtp = [...otp];
      newOtp[idx - 1] = '';
      setOtp(newOtp);
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = ['', '', '', '', '', ''];
    text.split('').forEach((ch, i) => { if (i < 6) newOtp[i] = ch; });
    setOtp(newOtp);
    if (text.length === 6) otpRefs.current[5]?.focus();
  };

  const handleSubmitMobile = () => {
    if (mobile.length !== 10) return;
    submitMobile(mobile);
    setOtp(['', '', '', '', '', '']);
    setOtpError(false);
  };

  const handleSubmitOtp = () => {
    const code = otp.join('');
    const ok = submitOtp(code);
    if (!ok) {
      setOtpError(true);
      setOtp(['', '', '', '', '', '']);
      setTimeout(() => otpRefs.current[0]?.focus(), 50);
    }
  };

  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    setOtpError(false);
    setResendTimer(30);
    setTimeout(() => otpRefs.current[0]?.focus(), 50);
  };

  useEffect(() => {
    if (beyondStep === 'success') {
      const t = setTimeout(() => completeBeyondFlow(), 1800);
      return () => clearTimeout(t);
    }
  }, [beyondStep, completeBeyondFlow]);

  return (
    <div className="beyond-sheet">
      {beyondStep === 'mobile' && (
        <>
          <div className="beyond-sheet-head">
            <div>
              <div className="beyond-sheet-title">Join <em>Beyond</em> — it&apos;s free</div>
              <div className="beyond-sheet-sub">Enter your mobile to unlock your savings on this booking</div>
            </div>
            <button className="beyond-sheet-close" onClick={closeBeyondSheet} aria-label="Close">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div className="beyond-benefit-row">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#9a7820', flexShrink: 0 }}><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>
            You save <strong>{formatINR(beyondDisc)}</strong> on this booking + 3% F&amp;B cashback
          </div>
          <div className="beyond-input-group">
            <label className="beyond-input-label">MOBILE NUMBER</label>
            <div className="mobile-input-row">
              <div className="country-prefix"><span>🇮🇳</span> +91</div>
              <input
                ref={mobileRef}
                type="tel"
                className="mobile-input"
                placeholder="10-digit mobile number"
                maxLength={10}
                inputMode="numeric"
                value={mobile}
                onChange={e => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                autoComplete="tel"
              />
            </div>
          </div>
          <div className="beyond-action-row">
            <button className="beyond-submit-btn" disabled={mobile.length !== 10} onClick={handleSubmitMobile}>Send OTP</button>
            <button className="beyond-skip-btn" onClick={skipBeyond}>Skip, book with 7% off</button>
          </div>
        </>
      )}
      {beyondStep === 'otp' && (
        <>
          <div className="beyond-sheet-head">
            <div>
              <div className="beyond-sheet-title">Verify your number</div>
              <div className="beyond-sheet-sub">We sent a 6-digit code to your mobile</div>
            </div>
            <button className="beyond-sheet-close" onClick={closeBeyondSheet} aria-label="Close">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div className="beyond-input-group">
            <div className="otp-row">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={el => { otpRefs.current[i] = el; }}
                  type="tel"
                  inputMode="numeric"
                  maxLength={1}
                  className={`otp-box${digit ? ' filled' : ''}`}
                  value={digit}
                  onChange={e => handleOtpChange(e.target.value, i)}
                  onKeyDown={e => handleOtpKeyDown(e, i)}
                  onPaste={handleOtpPaste}
                />
              ))}
            </div>
            <div className="otp-meta">
              <span className="otp-mobile-display">OTP sent to <strong>+91 {beyondMobile}</strong></span>
              <button className="otp-resend-link" disabled={resendTimer > 0} onClick={handleResend}>
                {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
              </button>
            </div>
            {otpError && <div className="otp-error show">Invalid OTP. Please try again.</div>}
          </div>
          <div className="beyond-action-row">
            <button className="beyond-submit-btn" disabled={otp.join('').length !== 6} onClick={handleSubmitOtp}>Verify &amp; continue</button>
            <button className="beyond-skip-btn" onClick={skipBeyond}>Skip</button>
          </div>
          <div style={{ fontSize: 10, color: '#9a7820', marginTop: 10, textAlign: 'center' }}>
            💡 Dev hint: enter <strong>123456</strong> to verify, any other 6 digits to see error
          </div>
        </>
      )}
      {beyondStep === 'success' && (
        <>
          <div className="beyond-success">
            <div className="beyond-success-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div className="beyond-success-title">Welcome to <em>Beyond Vibe Check</em></div>
            <div className="beyond-success-sub">Your savings have been applied to this booking</div>
          </div>
          <button className="beyond-submit-btn" onClick={completeBeyondFlow} style={{ width: '100%' }}>Continue to payment</button>
        </>
      )}
    </div>
  );
}
