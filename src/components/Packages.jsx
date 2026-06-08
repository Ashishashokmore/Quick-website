import { useInView } from '../hooks/useInView'
import '../styles/Packages.css'

const PLANS = [
  {
    name: 'Silver',
    price: '₹25,000',
    sub: 'Perfect for intimate events',
    color: '#9E9E9E',
    features: [
      '1 Photographer',
      '6 Hours Coverage',
      '300+ Edited Photos',
      'Online Gallery',
      'USB Drive Delivery',
      '— Videography',
      '— Drone Shots',
      '— Reel / Highlight Film',
    ],
    cta: 'Choose Silver',
  },
  {
    name: 'Gold',
    price: '₹50,000',
    sub: 'Most popular choice',
    color: '#C9A46B',
    popular: true,
    features: [
      '2 Photographers',
      '10 Hours Coverage',
      '600+ Edited Photos',
      'Cinematic Video Film',
      'Instagram Reel',
      'Drone Shots',
      'Online Private Gallery',
      'USB Drive + Print Album',
    ],
    cta: 'Choose Gold',
  },
  {
    name: 'Platinum',
    price: '₹90,000',
    sub: 'The ultimate experience',
    color: '#B5BED9',
    features: [
      '3 Photographers + 1 Videographer',
      'Full Day Coverage',
      '1000+ Edited Photos',
      'Cinematic Wedding Film',
      '2 Reels (Ceremony + Reception)',
      'Drone Shots & Aerial Film',
      'Pre-Wedding Shoot Included',
      'Luxury Print Album + USB',
    ],
    cta: 'Choose Platinum',
  },
]

export default function Packages() {
  const [ref, visible] = useInView(0.1)

  return (
    <section id="packages" className="section section--alt packages">
      <div className="container">
        <div className="section-header">
          <span className="section-header__script">Pricing</span>
          <h2 className="section-header__title">Wedding <span>Packages</span></h2>
          <div className="section-header__line" />
          <p className="section-header__sub">
            Transparent pricing with no hidden costs. Custom packages available — contact us to tailor a plan for your event.
          </p>
        </div>

        <div ref={ref} className="packages__grid">
          {PLANS.map((p, i) => (
            <div
              key={i}
              className={`pkg-card fade-in ${p.popular ? 'pkg-card--popular' : ''} ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              {p.popular && <div className="pkg-card__ribbon">Most Popular</div>}

              <div className="pkg-card__header" style={{ '--pkg-color': p.color }}>
                <span className="pkg-card__name">{p.name}</span>
                <div className="pkg-card__price">{p.price}</div>
                <p className="pkg-card__sub">{p.sub}</p>
              </div>

              <ul className="pkg-card__features">
                {p.features.map((f, j) => (
                  <li key={j} className={f.startsWith('—') ? 'pkg-card__feature--off' : ''}>
                    {f.startsWith('—') ? (
                      <><span className="pkg-icon pkg-icon--no">✕</span>{f.slice(2)}</>
                    ) : (
                      <><span className="pkg-icon pkg-icon--yes">✓</span>{f}</>
                    )}
                  </li>
                ))}
              </ul>

              <a href="#enquiry" className={`pkg-card__cta btn ${p.popular ? 'btn--wine' : 'btn--outline-wine'}`}>
                {p.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="packages__note">
          * All packages include digital delivery. Travel charges may apply for destinations outside Hyderabad.
          Contact us for customised quotes.
        </p>
      </div>
    </section>
  )
}
