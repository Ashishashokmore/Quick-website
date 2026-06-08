import { useInView } from '../hooks/useInView'
import '../styles/Services.css'

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="24" cy="20" r="10"/><path d="M8 42c0-8.84 7.16-16 16-16s16 7.16 16 16"/>
        <path d="M32 8l4-4 4 4-4 4z"/>
      </svg>
    ),
    title: 'Pre-Wedding Shoots',
    desc: 'Romantic, candid, and creative pre-wedding sessions that capture the excitement and love before your big day. Indoor, outdoor, destination — your vision, our craft.',
    tag: 'Signature Service',
    img: 'https://picsum.photos/seed/wt-sv1/500/340',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="14" width="40" height="28" rx="4"/>
        <circle cx="24" cy="28" r="8"/>
        <path d="M16 14v-4a4 4 0 018 0v4M24 14v-4a4 4 0 018 0v4"/>
      </svg>
    ),
    title: 'Wedding Photography',
    desc: 'Complete, full-day wedding coverage capturing every emotion — from the morning preparations to the last dance. Every moment preserved with artistic precision.',
    tag: 'Most Popular',
    img: 'https://picsum.photos/seed/wt-sv2/500/340',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="12" width="32" height="24" rx="3"/>
        <path d="M34 18l12-6v24l-12-6V18z"/>
      </svg>
    ),
    title: 'Cinematic Videography',
    desc: 'Hollywood-grade wedding films with drone shots, slow-motion sequences, and a beautiful cinematic narrative that tells your love story like a movie.',
    tag: 'Editor\'s Pick',
    img: 'https://picsum.photos/seed/wt-sv3/500/340',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="8" y="8" width="32" height="32" rx="16"/>
        <path d="M18 24l6 4 6-8"/>
      </svg>
    ),
    title: 'Instagram Reels & Highlights',
    desc: 'Trendy, short-form wedding reels and highlight films optimized for social media. Share your most beautiful moments with the world in style.',
    tag: 'Trending',
    img: 'https://picsum.photos/seed/wt-sv4/500/340',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M24 4l6 10h12L32 22l4 14-12-8-12 8 4-14L6 14h12z"/>
      </svg>
    ),
    title: 'Drone & Aerial Shots',
    desc: 'Breathtaking aerial perspectives of your venue, ceremony, and celebrations. Elevate your wedding album with cinematic drone footage.',
    tag: 'Wow Factor',
    img: 'https://picsum.photos/seed/wt-sv5/500/340',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M24 4C12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20S35.05 4 24 4z"/>
        <path d="M16 24l6 6 10-12"/>
      </svg>
    ),
    title: 'Post-Wedding Shoots',
    desc: 'Extend the magic beyond the big day. Trash the dress, honeymoon shoots, or a relaxed anniversary session — relive the romance.',
    tag: 'Unique Experience',
    img: 'https://picsum.photos/seed/wt-sv6/500/340',
  },
]

export default function Services() {
  const [ref, visible] = useInView(0.1)

  return (
    <section id="services" className="section section--alt services">
      <div className="container">
        <div className="section-header">
          <span className="section-header__script">What We Offer</span>
          <h2 className="section-header__title">Our <span>Services</span></h2>
          <div className="section-header__line" />
          <p className="section-header__sub">
            From pre-wedding magic to cinematic films — we deliver end-to-end visual storytelling with passion and artistry.
          </p>
        </div>

        <div ref={ref} className="services__grid">
          {SERVICES.map((s, i) => (
            <div key={i} className={`service-card fade-in ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="service-card__image">
                <img src={s.img} alt={s.title} />
                <span className="service-card__tag">{s.tag}</span>
              </div>
              <div className="service-card__body">
                <div className="service-card__icon">{s.icon}</div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.desc}</p>
                <a href="#enquiry" className="service-card__link">
                  Enquire Now
                  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                    <path d="M7 10h6M10 7l3 3-3 3"/>
                    <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
