export default function MoreProperties() {
  const props = [
    { name: 'Saltstayz Premier', loc: 'Cyber City · 6 km away', rating: '★ 4.8', reviews: '428 reviews', price: '₹4,200', tier: 'premier', img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=75', alt: 'Saltstayz Premier Cyber City' },
    { name: 'Saltstayz Autograph', loc: 'MG Road · 4 km away', rating: '★ 4.7', reviews: '381 reviews', price: '₹5,800', tier: 'autograph', img: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=75', alt: 'Saltstayz Autograph MG Road' },
    { name: 'Saltstayz Premier', loc: 'Sohna Road · 9 km away', rating: '★ 4.6', reviews: '312 reviews', price: '₹3,900', tier: 'premier', img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=75', alt: 'Saltstayz Premier Sohna Road' },
  ];
  return (
    <div className="more-props-section">
      <div className="section-eyebrow">EXPLORE MORE</div>
      <h2 className="section-heading">More Saltstayz in Gurgaon</h2>
      <div className="props-scroll">
        {props.map((p, i) => (
          <a key={i} className="prop-card">
            <div className="prop-img-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="prop-img" src={p.img} alt={p.alt} />
              <span className={`prop-tier-badge ${p.tier}`}>{p.tier.toUpperCase()}</span>
            </div>
            <div className="prop-body">
              <div className="prop-name">{p.name}</div>
              <div className="prop-loc">{p.loc}</div>
              <div className="prop-rating"><span className="prop-rating-val">{p.rating}</span> · {p.reviews}</div>
              <div className="prop-price">{p.price} <span className="night">/night</span></div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
