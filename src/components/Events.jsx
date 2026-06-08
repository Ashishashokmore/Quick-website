import { useInView } from '../hooks/useInView'
import '../styles/Events.css'

const EVENTS = [
  { emoji: '🎂', title: 'Birthday Celebrations', desc: 'From intimate gatherings to grand parties, we capture every laugh, every dance, and every memory of your birthday celebration.', img: 'https://picsum.photos/seed/wt-ev1/400/300' },
  { emoji: '👶', title: 'Baby Showers', desc: 'Soft, warm, and joyful photography that captures the anticipation and love surrounding your little one\'s arrival.', img: 'https://picsum.photos/seed/wt-ev2/400/300' },
  { emoji: '🌸', title: 'Naming Ceremonies', desc: 'Beautiful coverage of the first grand celebration of your child\'s new life — every blessing captured with care.', img: 'https://picsum.photos/seed/wt-ev3/400/300' },
  { emoji: '🤰', title: 'Maternity Shoots', desc: 'Stunning, artistic maternity photography celebrating the beauty of motherhood — timeless portraits you\'ll treasure forever.', img: 'https://picsum.photos/seed/wt-ev4/400/300' },
  { emoji: '💍', title: 'Anniversary Shoots', desc: 'Renew the romance and relive your love story. Beautiful couple portraits to celebrate every year together.', img: 'https://picsum.photos/seed/wt-ev5/400/300' },
  { emoji: '🏢', title: 'Corporate Events', desc: 'Professional event photography for conferences, product launches, team events, and all corporate milestones.', img: 'https://picsum.photos/seed/wt-ev6/400/300' },
]

export default function Events() {
  const [ref, visible] = useInView(0.1)

  return (
    <section id="events" className="section events">
      <div className="container">
        <div className="section-header">
          <span className="section-header__script">Beyond Weddings</span>
          <h2 className="section-header__title">Events We <span>Celebrate</span></h2>
          <div className="section-header__line" />
          <p className="section-header__sub">
            Every milestone in life deserves to be beautifully documented. We bring the same passion and artistry to every event.
          </p>
        </div>

        <div ref={ref} className="events__grid">
          {EVENTS.map((e, i) => (
            <div key={i} className={`event-card fade-in ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="event-card__img-wrap">
                <img src={e.img} alt={e.title} />
                <div className="event-card__overlay" />
                <span className="event-card__emoji">{e.emoji}</span>
              </div>
              <div className="event-card__body">
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
                <a href="#enquiry">Book This →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
