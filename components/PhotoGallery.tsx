export default function PhotoGallery() {
  return (
    <div className="photo-gallery" id="photos-section">
      <div className="photo photo-main" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&q=75')" }}>
        <span className="photo-badge">NEW PROPERTY</span>
      </div>
      <div className="photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=75')" }}></div>
      <div className="photo photo-more" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=75')" }}>
        <div className="photo-more-content">
          <div className="photo-more-num">+14</div>
          <div className="photo-more-label">View all</div>
        </div>
      </div>
    </div>
  );
}
