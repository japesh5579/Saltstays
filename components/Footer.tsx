export default function Footer() {
  return (
    <div className="footer seo-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-col footer-col-brand">
            <div className="footer-logo">Salt<em>stayz</em></div>
            <div className="footer-tag">Mid-premium hospitality across 31 hotels in India — built for business, leisure &amp; celebrations.</div>
            <div className="footer-social">
              {[
                { label: 'Instagram', icon: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></> },
                { label: 'Facebook', icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/> },
                { label: 'LinkedIn', icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></> },
                { label: 'YouTube', icon: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></> },
              ].map(s => (
                <a key={s.label} aria-label={s.label} className="footer-social-link">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg>
                </a>
              ))}
            </div>
          </div>
          <div className="footer-col">
            <div className="footer-heading">Hotels by city</div>
            <ul className="footer-links-list">
              {['Hotels in Gurgaon','Hotels in Delhi','Hotels in Mumbai','Hotels in Bengaluru','Hotels in Pune','Hotels in Jaipur','Hotels in Goa','Hotels in Hyderabad','Hotels in Chennai','Hotels in Kolkata','View all cities →'].map(l => <li key={l}><a>{l}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <div className="footer-heading">Gurgaon by area</div>
            <ul className="footer-links-list">
              {['Golf Course Road','Cyber City','MG Road','Sohna Road','Sector 29','Udyog Vihar','DLF Phase 1','Sushant Lok'].map(l => <li key={l}><a>{l}</a></li>)}
            </ul>
            <div className="footer-heading" style={{ marginTop: 22 }}>Our brands</div>
            <ul className="footer-links-list">
              {['Saltstayz Autograph','Saltstayz Premier','Saltstayz Signature','Saltstayz Select'].map(l => <li key={l}><a>{l}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <div className="footer-heading">Experiences</div>
            <ul className="footer-links-list">
              {['Business travel','Weekend getaways','Wedding venues','Banquet halls','Corporate offsites','Restaurants & bars','Spa & wellness','Group bookings'].map(l => <li key={l}><a>{l}</a></li>)}
            </ul>
            <div className="footer-heading" style={{ marginTop: 22 }}>Beyond <em>loyalty</em></div>
            <ul className="footer-links-list">
              {["Join Beyond — it's free",'Member benefits','Tier structure','F&B cashback'].map(l => <li key={l}><a>{l}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <div className="footer-heading">Company</div>
            <ul className="footer-links-list">
              {['About Saltstayz','Careers','Press','Partner with us','List your property','Media & investors','Sustainability'].map(l => <li key={l}><a>{l}</a></li>)}
            </ul>
            <div className="footer-heading" style={{ marginTop: 22 }}>Help</div>
            <ul className="footer-links-list">
              {['Contact us','FAQs','Cancellation policy','Booking support','Corporate enquiry'].map(l => <li key={l}><a>{l}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="footer-seo-text">
          <strong>Saltstayz Autograph, Golf Course Road, Gurgaon</strong> is a premium business hotel in the heart of Gurgaon&apos;s financial district, offering well-appointed rooms, a rooftop pool, fully equipped gym, on-site restaurants, and flexible banquet spaces for corporate events and weddings. Located minutes from Cyber City, Ambience Mall, and major corporate offices, with IGI Airport under 40 minutes away. Our Beyond loyalty program rewards direct bookings with discounts up to 15%, complimentary breakfast, F&amp;B cashback, priority check-in/check-out, and complimentary room upgrades across all Saltstayz properties.
        </div>
        <div className="footer-bottom">
          <div className="footer-legal-links">
            <a>Privacy policy</a><span className="footer-sep">·</span>
            <a>Terms of service</a><span className="footer-sep">·</span>
            <a>Cookie policy</a><span className="footer-sep">·</span>
            <a>Accessibility</a><span className="footer-sep">·</span>
            <a>Sitemap</a>
          </div>
          <div className="footer-copyright">© 2026 Saltstayz Hospitality Pvt. Ltd. · All rights reserved · CIN: U55101DL2018PTC000001</div>
        </div>
      </div>
    </div>
  );
}
