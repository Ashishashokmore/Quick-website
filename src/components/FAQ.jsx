import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import '../styles/FAQ.css'

const FAQS = [
  {
    q: 'How do I book WeddingTale for my wedding?',
    a: 'Simply fill out the enquiry form on our website or call us directly. We\'ll schedule a free consultation call to understand your vision, discuss packages, and lock in your date. We recommend booking at least 3–6 months in advance.',
  },
  {
    q: 'What is included in the wedding packages?',
    a: 'Our packages vary from Silver to Platinum. All include professional photography, online gallery, and USB delivery. Higher tiers add videography, drone shots, reels, and pre-wedding shoots. See our Packages section for detailed inclusions.',
  },
  {
    q: 'How long does it take to receive the photos and videos?',
    a: 'Edited wedding photos are delivered within 30 days, and cinematic video films within 45–60 days. You\'ll receive a sneak peek of 10–15 photos within the first week after your event!',
  },
  {
    q: 'Do you travel for destination weddings?',
    a: 'Absolutely! We love destination weddings. We cover events across India and internationally. Travel and accommodation costs are added on top of the base package — we\'ll provide a detailed quote for your destination.',
  },
  {
    q: 'What equipment do you use?',
    a: 'We shoot with Sony Alpha & Canon R flagship mirrorless cameras, professional cinema lenses, DJI drones for aerial footage, and cinema-grade video equipment. All gear is regularly maintained and backed up on-site.',
  },
  {
    q: 'Can we customise a package for our event?',
    a: 'Yes! Every event is unique. We create custom packages for any combination of services, duration, and event type. Contact us with your requirements and we\'ll craft the perfect plan for you.',
  },
  {
    q: 'Do you also cover events other than weddings?',
    a: 'Definitely! We specialize in birthdays, baby showers, naming ceremonies, maternity shoots, anniversaries, corporate events, and any special milestone. The same quality and passion, for every celebration.',
  },
  {
    q: 'How do we receive our final photos and videos?',
    a: 'All photos are delivered via a private, password-protected online gallery where you can view, download, and share. You also receive a professionally labelled USB drive, and print albums for higher-tier packages.',
  },
]

export default function FAQ() {
  const [ref, visible] = useInView(0.05)
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="section faq">
      <div className="container">
        <div className="section-header">
          <span className="section-header__script">Got Questions?</span>
          <h2 className="section-header__title">Frequently Asked <span>Questions</span></h2>
          <div className="section-header__line" />
          <p className="section-header__sub">
            Everything you need to know before booking us. Can't find your answer? Just ask!
          </p>
        </div>

        <div ref={ref} className={`faq__list fade-in ${visible ? 'visible' : ''}`}>
          {FAQS.map((f, i) => (
            <div key={i} className={`faq__item ${open === i ? 'faq__item--open' : ''}`}>
              <button className="faq__question" onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{f.q}</span>
                <span className="faq__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18">
                    <path d={open === i ? 'M18 15l-6-6-6 6' : 'M6 9l6 6 6-6'} />
                  </svg>
                </span>
              </button>
              <div className="faq__answer">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="faq__cta">
          <p>Still have questions?</p>
          <a href="#enquiry" className="btn btn--wine">Ask Us Directly</a>
        </div>
      </div>
    </section>
  )
}
