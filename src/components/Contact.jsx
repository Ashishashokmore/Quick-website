import { useInView } from '../hooks/useInView'
import '../styles/Contact.css'

const DETAILS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28">
        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Our Studio',
    value: '42, Jubilee Hills Road No. 36',
    sub: 'Hyderabad, Telangana — 500034',
    href: null,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.03 1.22 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
      </svg>
    ),
    label: 'Call / WhatsApp',
    value: '+91 98765 43210',
    sub: 'Mon–Sat · 9:00 AM – 7:00 PM',
    href: 'tel:+919876543210',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email Us',
    value: 'hello@weddingtale.in',
    sub: 'We reply within 24 hours',
    href: 'mailto:hello@weddingtale.in',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28">
        <circle cx="12" cy="12" r="10"/>
        <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
    label: 'Website',
    value: 'www.weddingtale.in',
    sub: 'Visit our online portfolio',
    href: '#',
  },
]

export default function Contact() {
  const [ref, visible] = useInView(0.1)

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-header">
          <span className="section-header__script">Reach Out</span>
          <h2 className="section-header__title">Contact <span>Us</span></h2>
          <div className="section-header__line" />
        </div>

        <div ref={ref} className={`contact__grid fade-in ${visible ? 'visible' : ''}`}>
          <div className="contact__info">
            <h3 className="contact__info-title">
              Let's Create Something<br />
              <span>Beautiful Together</span>
            </h3>
            <p className="contact__info-text">
              Whether you're planning your dream wedding or a special event, we'd love to hear from you.
              Reach out through any of the channels below, or fill out our enquiry form.
            </p>

            <div className="contact__details">
              {DETAILS.map((d, i) => (
                <div key={i} className="contact__detail">
                  <div className="contact__detail-icon">{d.icon}</div>
                  <div>
                    <span className="contact__detail-label">{d.label}</span>
                    {d.href ? (
                      <a href={d.href} className="contact__detail-value">{d.value}</a>
                    ) : (
                      <strong className="contact__detail-value">{d.value}</strong>
                    )}
                    <span className="contact__detail-sub">{d.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact__working-hours">
              <strong>Working Hours</strong>
              <div className="contact__hours-grid">
                <span>Monday – Saturday</span><span>9:00 AM – 7:00 PM</span>
                <span>Sunday</span><span>10:00 AM – 4:00 PM</span>
              </div>
            </div>
          </div>

          <div className="contact__map">
            <div className="contact__map-placeholder">
              <div className="contact__map-pin">
                <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/>
                </svg>
              </div>
              <strong>WeddingTale Studio</strong>
              <span>42, Jubilee Hills, Hyderabad</span>
              <a href="#" className="contact__directions btn btn--wine">
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
