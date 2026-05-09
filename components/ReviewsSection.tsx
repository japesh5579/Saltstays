export default function ReviewsSection() {
  return (
    <div className="reviews" id="reviews-section">
      <div className="section-eyebrow">GUEST EXPERIENCES</div>
      <h2 className="section-heading">Reviews</h2>
      <div className="review-summary">
        <div className="review-score">
          <div className="review-num">4.9</div>
          <div className="review-stars">★★★★★</div>
          <div className="review-count">642 reviews</div>
        </div>
        <div className="review-bars">
          {[['Service', 98, 4.9], ['Cleanliness', 96, 4.8], ['Location', 94, 4.7], ['Value', 92, 4.6]].map(([label, w, score]) => (
            <div key={label} className="review-bar-row">
              <span>{label}</span>
              <div className="review-bar"><div className="review-bar-fill" style={{ width: `${w}%` }}></div></div>
              <span>{score}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="review-card">
        <div className="review-head">
          <div className="reviewer">
            <div className="avatar">AK</div>
            <div>
              <div className="reviewer-name">Arjun Kapoor</div>
              <div className="reviewer-meta">Golf Course Rd · Feb 2026</div>
            </div>
          </div>
          <div className="review-stars-small">★★★★★</div>
        </div>
        <div className="review-text">Stunning property on Golf Course Road. The glass facade is striking, breakfast was excellent, and the rooftop pool at sunset is unreal.</div>
      </div>
      <div className="review-card">
        <div className="review-head">
          <div className="reviewer">
            <div className="avatar" style={{ background: '#FBEAF0', color: '#72243E' }}>PS</div>
            <div>
              <div className="reviewer-name">Priya Sharma</div>
              <div className="reviewer-meta">Anniversary stay · Jan 2026</div>
            </div>
          </div>
          <div className="review-stars-small">★★★★★</div>
        </div>
        <div className="review-text">Booked for our anniversary. The team pre-decorated the room and set up a private dinner on the terrace. Felt truly special.</div>
      </div>
      <button className="see-all-btn">See all 642 reviews</button>
    </div>
  );
}
