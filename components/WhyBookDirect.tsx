export default function WhyBookDirect() {
  return (
    <div className="why-direct" id="why-book-direct-section">
      <div className="why-direct-eyebrow">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
        <span>BOOK SMARTER</span>
      </div>
      <h2 className="section-heading" style={{ marginBottom: 12 }}>Why book direct?</h2>
      <div className="compare-table">
        <div className="compare-row header">
          <div className="compare-header-label">Benefit</div>
          <div className="compare-direct">Direct ✓</div>
          <div className="compare-header-label" style={{ textAlign: 'center' }}>OTA</div>
        </div>
        {[
          ['Best price guarantee', '✓', '✗'],
          ['Complimentary breakfast', '✓', '✗'],
          ['F&B cashback', '✓', '✗'],
          ['Free cancellation', '✓', 'Up to 20% fee'],
          ['OTA service fee', 'None', '12–18%'],
        ].map(([label, direct, ota]) => (
          <div key={label} className="compare-row">
            <div className="compare-label">{label}</div>
            <div className="compare-direct"><span className={direct === '✓' ? 'tick' : ''}>{direct}</span></div>
            <div className="compare-ota"><span className={ota === '✗' ? 'cross' : ''}>{ota}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}
