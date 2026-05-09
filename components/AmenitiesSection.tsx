export default function AmenitiesSection() {
  return (
    <div className="amenities" id="amenities-section">
      <div className="section-eyebrow">WHAT&apos;S AVAILABLE</div>
      <div className="amenities-grid">
        <div className="amenity-chip">
          <span className="amenity-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg>
          </span>
          High-speed WiFi
        </div>
        <div className="amenity-chip">
          <span className="amenity-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 16c3 0 3-2 6-2s3 2 6 2 3-2 6-2"/><path d="M2 21c3 0 3-2 6-2s3 2 6 2 3-2 6-2"/><circle cx="12" cy="7" r="3"/><path d="M5 11v-1a7 7 0 0 1 14 0v1"/></svg>
          </span>
          Rooftop pool
        </div>
        <div className="amenity-chip">
          <span className="amenity-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4v16M18 4v16M6 8h12M6 16h12M2 12h2M20 12h2"/></svg>
          </span>
          Fully equipped gym
        </div>
        <div className="amenity-chip">
          <span className="amenity-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9"/><path d="M14 9h4a2 2 0 0 1 2 2v5"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M9 18h6"/></svg>
          </span>
          Complimentary parking
        </div>
      </div>
      <div className="amenities-more">+ 11 more amenities</div>
    </div>
  );
}
