export default function LocationSection() {
  return (
    <div className="location" id="location-section">
      <div className="section-eyebrow">WHERE WE ARE</div>
      <h2 className="section-heading">Location &amp; nearby</h2>
      <div className="location-address">Plot 22, Golf Course Road Extension, Sector 58, Gurgaon</div>
      <div className="map-placeholder">
        <svg className="map-pin" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="#fff" strokeWidth="1.5"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z"/></svg>
      </div>
      <div className="nearby-list">
        {[
          ['Golf Course Metro', 'Yellow Line, DMRC', '4 min walk'],
          ['Cyber Hub', 'DLF Cyber City', '8 min drive'],
          ['Ambience Mall', 'Shopping & dining', '12 min drive'],
          ['IGI Airport Terminal 3', 'International', '35 min drive'],
          ['Fortis Hospital', 'Sector 62, Gurgaon', '6 min drive'],
        ].map(([name, sub, dist]) => (
          <div key={name} className="nearby-row">
            <div><div className="nearby-name">{name}</div><div className="nearby-sub">{sub}</div></div>
            <div className="nearby-dist">{dist}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
