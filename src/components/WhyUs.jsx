import { useInView } from '../hooks/useInView'
import '../styles/WhyUs.css'

const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" width="44" height="44">
        <path d="M24 4l4 8 9 1.3-6.5 6.3 1.5 9L24 24l-8 4.6 1.5-9L11 13.3l9-1.3z"/>
        <path d="M12 32l-6 12M36 32l6 12M24 38v8"/>
      </svg>
    ),
    title: 'Award-Winning Team',
    desc: 'Our photographers and videographers have won 50+ national and international photography awards. You\'re in the hands of true masters.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" width="44" height="44">
        <rect x="8" y="20" width="32" height="22" rx="3"/>
        <path d="M16 20v-6a8 8 0 0116 0v6"/>
        <circle cx="24" cy="31" r="3"/>
        <path d="M24 34v4"/>
      </svg>
    ),
    title: 'Premium Equipment',
    desc: 'We shoot with Sony & Canon flagship mirrorless systems, cinema lenses, pro drones, and cinema cameras for unmatched image quality.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" width="44" height="44">
        <circle cx="24" cy="24" r="18"/>
        <path d="M24 14v10l6 6"/>
      </svg>
    ),
    title: 'On-Time Delivery',
    desc: 'We understand how precious every moment is. Edited photos within 30 days, films within 60 days — delivered to a private online gallery.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" width="44" height="44">
        <path d="M24 4C14 4 6 12 6 22c0 12 18 22 18 22s18-10 18-22c0-10-8-18-18-18z"/>
        <circle cx="24" cy="22" r="5"/>
      </svg>
    ),
    title: 'Pan-India Coverage',
    desc: 'Based in Hyderabad, we travel across India and internationally for destination weddings. No location is too far for us.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" width="44" height="44">
        <path d="M8 36l10-12 8 8 6-8 10 12H8z"/>
        <circle cx="14" cy="18" r="4"/>
      </svg>
    ),
    title: 'Cinematic Post-Production',
    desc: 'Professional colour grading, visual effects, and cinematic editing that transforms your wedding footage into a true masterpiece.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" width="44" height="44">
        <path d="M24 4l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z"/>
        <path d="M14 34l-8 8M34 34l8 8"/>
      </svg>
    ),
    title: 'Personalised Experience',
    desc: 'Every couple and family is unique. We offer customised planning sessions, detailed shot lists, and a dedicated coordinator for your event.',
  },
]

export default function WhyUs() {
  const [ref, visible] = useInView(0.1)

  return (
    <section className="section why-us">
      <div className="container">
        <div className="section-header">
          <span className="section-header__script">Why Choose Us</span>
          <h2 className="section-header__title">The WeddingTale <span>Difference</span></h2>
          <div className="section-header__line" />
        </div>

        <div ref={ref} className="whyus__grid">
          {FEATURES.map((f, i) => (
            <div key={i} className={`whyus-card fade-in ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${i * 0.09}s` }}>
              <div className="whyus-card__icon">{f.icon}</div>
              <h3 className="whyus-card__title">{f.title}</h3>
              <p className="whyus-card__desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
