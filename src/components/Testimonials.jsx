import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import '../styles/Testimonials.css'

const REVIEWS = [
  {
    name: 'Priya & Arjun Sharma',
    event: 'Wedding — Hyderabad',
    avatar: 'https://picsum.photos/seed/wt-av1/100/100',
    rating: 5,
    text: 'WeddingTale absolutely outdid themselves! Every photo tells our story so beautifully. We laughed, cried, and relived every moment. The cinematic film is something we will treasure for the rest of our lives. Highly recommended!',
  },
  {
    name: 'Sneha & Rohan Mehta',
    event: 'Wedding + Pre-Wedding — Mumbai',
    avatar: 'https://picsum.photos/seed/wt-av2/100/100',
    rating: 5,
    text: 'The team was so professional and warm. They made us feel completely at ease and the results were breathtaking. Our pre-wedding shoot at Lonavala was like a dream — each photo is frame-worthy. Thank you WeddingTale!',
  },
  {
    name: 'Kavitha & Suresh Kumar',
    event: 'Wedding — Bengaluru',
    avatar: 'https://picsum.photos/seed/wt-av3/100/100',
    rating: 5,
    text: 'From the first consultation to final delivery, everything was seamless. The drone shots of our venue were jaw-dropping, and the wedding film made the whole family cry with joy. Worth every rupee!',
  },
  {
    name: 'Ananya Reddy',
    event: 'Baby Shower — Hyderabad',
    avatar: 'https://picsum.photos/seed/wt-av4/100/100',
    rating: 5,
    text: 'I booked WeddingTale for my baby shower and I am so glad I did. The photos are incredibly soft, warm, and artistic. They captured every sweet moment beautifully. Will definitely book again for the naming ceremony!',
  },
]

export default function Testimonials() {
  const [ref, visible] = useInView(0.1)
  const [active, setActive] = useState(0)

  return (
    <section className="section section--alt testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-header__script">Kind Words</span>
          <h2 className="section-header__title">Happy <span>Couples & Families</span></h2>
          <div className="section-header__line" />
        </div>

        <div ref={ref} className={`testimonials__wrap fade-in ${visible ? 'visible' : ''}`}>
          <div className="testimonials__featured">
            <div className="testimonials__quote-mark">"</div>
            <p className="testimonials__text">{REVIEWS[active].text}</p>
            <div className="testimonials__meta">
              <img src={REVIEWS[active].avatar} alt={REVIEWS[active].name} className="testimonials__avatar" />
              <div>
                <strong className="testimonials__name">{REVIEWS[active].name}</strong>
                <span className="testimonials__event">{REVIEWS[active].event}</span>
                <div className="testimonials__stars">
                  {'★'.repeat(REVIEWS[active].rating)}
                </div>
              </div>
            </div>
          </div>

          <div className="testimonials__list">
            {REVIEWS.map((r, i) => (
              <button
                key={i}
                className={`testimonials__card ${i === active ? 'testimonials__card--active' : ''}`}
                onClick={() => setActive(i)}
              >
                <img src={r.avatar} alt={r.name} />
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.event}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
