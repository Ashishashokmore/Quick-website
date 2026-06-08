import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import '../styles/EnquiryForm.css'

const SERVICES_LIST = [
  'Wedding Photography',
  'Wedding Videography',
  'Cinematic Film',
  'Pre-Wedding Shoot',
  'Post-Wedding Shoot',
  'Instagram Reels',
  'Drone / Aerial Shots',
  'Birthday',
  'Baby Shower',
  'Naming Ceremony',
  'Maternity Shoot',
  'Anniversary',
  'Corporate Event',
]

const INIT = {
  name: '', email: '', phone: '', date: '',
  eventType: '', service: '', venue: '', budget: '', message: '',
}

export default function EnquiryForm() {
  const [ref, visible] = useInView(0.1)
  const [form, setForm] = useState(INIT)
  const [submitted, setSubmitted] = useState(false)

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="enquiry" className="section enquiry">
      <div className="enquiry__bg" />
      <div className="container">
        <div className="section-header">
          <span className="section-header__script" style={{ color: '#E8CFA0' }}>Let's Connect</span>
          <h2 className="section-header__title" style={{ color: '#fff' }}>
            Book Your <span style={{ color: 'var(--gold)' }}>Session</span>
          </h2>
          <div className="section-header__line" />
          <p className="section-header__sub" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Fill in your details and we'll get back to you within 24 hours with a personalised quote.
          </p>
        </div>

        <div ref={ref} className={`enquiry__card fade-in ${visible ? 'visible' : ''}`}>
          {submitted ? (
            <div className="enquiry__success">
              <div className="enquiry__success-icon">♥</div>
              <h3>Thank You!</h3>
              <p>Your enquiry has been received. Our team will reach out within 24 hours.</p>
              <button className="btn btn--wine" onClick={() => setSubmitted(false)}>Submit Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="enquiry__form">
              <div className="enquiry__row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" placeholder="Your Name" value={form.name} onChange={set('name')} required />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" placeholder="you@email.com" value={form.email} onChange={set('email')} required />
                </div>
              </div>

              <div className="enquiry__row">
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={set('phone')} required />
                </div>
                <div className="form-group">
                  <label>Event Date *</label>
                  <input type="date" value={form.date} onChange={set('date')} required />
                </div>
              </div>

              <div className="enquiry__row">
                <div className="form-group">
                  <label>Event Type *</label>
                  <select value={form.eventType} onChange={set('eventType')} required>
                    <option value="">Select Event Type</option>
                    <option>Wedding</option>
                    <option>Pre-Wedding Shoot</option>
                    <option>Birthday</option>
                    <option>Baby Shower</option>
                    <option>Naming Ceremony</option>
                    <option>Maternity Shoot</option>
                    <option>Anniversary</option>
                    <option>Corporate Event</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Service Required *</label>
                  <select value={form.service} onChange={set('service')} required>
                    <option value="">Select Service</option>
                    {SERVICES_LIST.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="enquiry__row">
                <div className="form-group">
                  <label>Venue / City</label>
                  <input type="text" placeholder="Event venue or city" value={form.venue} onChange={set('venue')} />
                </div>
                <div className="form-group">
                  <label>Approximate Budget</label>
                  <select value={form.budget} onChange={set('budget')}>
                    <option value="">Select Budget Range</option>
                    <option>Below ₹25,000</option>
                    <option>₹25,000 – ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>Above ₹1,00,000</option>
                    <option>Custom / Open</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Message / Special Requirements</label>
                <textarea
                  placeholder="Tell us about your vision, specific shots you want, or any questions..."
                  rows={4}
                  value={form.message}
                  onChange={set('message')}
                />
              </div>

              <button type="submit" className="btn btn--gold enquiry__submit">
                Send Enquiry
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18">
                  <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
