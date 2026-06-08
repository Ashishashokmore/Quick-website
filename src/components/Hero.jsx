import { useState, useEffect, useCallback } from 'react'
import '../styles/Hero.css'

const SLIDES = [
  {
    bg: 'https://picsum.photos/seed/wt-hero1/1920/1080',
    tag: 'Wedding Photography',
    title: 'Every Love Story',
    sub: 'Deserves to be Told Beautifully',
  },
  {
    bg: 'https://picsum.photos/seed/wt-hero2/1920/1080',
    tag: 'Cinematic Videography',
    title: 'Timeless Moments',
    sub: 'Captured Through Our Lens Forever',
  },
  {
    bg: 'https://picsum.photos/seed/wt-hero3/1920/1080',
    tag: 'Pre-Wedding Shoots',
    title: 'Your Story Begins',
    sub: 'Before the Magic of the Big Day',
  },
  {
    bg: 'https://picsum.photos/seed/wt-hero4/1920/1080',
    tag: 'Events & Celebrations',
    title: 'Every Celebration',
    sub: 'A Memory to Cherish for a Lifetime',
  },
]

export default function Hero() {
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)

  const goTo = useCallback((idx) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => { setActive(idx); setAnimating(false) }, 300)
  }, [animating])

  const next = useCallback(() => {
    goTo((active + 1) % SLIDES.length)
  }, [active, goTo])

  useEffect(() => {
    const t = setInterval(next, 5500)
    return () => clearInterval(t)
  }, [next])

  return (
    <section id="home" className="hero">
      {/* Background slides */}
      <div className="hero__slides">
        {SLIDES.map((s, i) => (
          <div
            key={i}
            className={`hero__slide ${i === active ? 'hero__slide--active' : ''}`}
            style={{ backgroundImage: `url(${s.bg})` }}
          />
        ))}
      </div>

      {/* Gradient overlay */}
      <div className="hero__overlay" />

      {/* Decorative corner ornaments */}
      <div className="hero__ornament hero__ornament--tl" />
      <div className="hero__ornament hero__ornament--br" />

      {/* Content */}
      <div className={`hero__content ${animating ? 'hero__content--fade' : ''}`}>
        <span className="hero__tag">{SLIDES[active].tag}</span>
        <h1 className="hero__title">{SLIDES[active].title}</h1>
        <p className="hero__sub">{SLIDES[active].sub}</p>
        <div className="hero__btns">
          <a href="#enquiry" className="btn btn--gold">Book a Session</a>
          <a href="#gallery" className="btn btn--outline-white">View Our Work</a>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="hero__indicators">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`hero__dot ${i === active ? 'hero__dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="hero__scroll-hint">
        <span>Scroll to Explore</span>
        <div className="hero__scroll-line" />
      </div>

      {/* Floating stats bar */}
      <div className="hero__stats">
        {[
          { num: '500+', label: 'Couples' },
          { num: '200+', label: 'Events' },
          { num: '5+',   label: 'Years' },
          { num: '50+',  label: 'Awards' },
        ].map(s => (
          <div key={s.label} className="hero__stat">
            <strong>{s.num}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
