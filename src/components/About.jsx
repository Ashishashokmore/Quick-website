import { useInView } from '../hooks/useInView'
import '../styles/About.css'

export default function About() {
  const [ref, visible] = useInView()

  return (
    <section id="about" className="section about">
      <div className="container">
        <div ref={ref} className={`about__grid fade-in ${visible ? 'visible' : ''}`}>
          {/* Image column */}
          <div className="about__images">
            <div className="about__img-main">
              <img src="https://picsum.photos/seed/wt-about1/600/750" alt="Wedding couple" />
            </div>
            <div className="about__img-accent">
              <img src="https://picsum.photos/seed/wt-about2/400/400" alt="Wedding details" />
              <div className="about__badge">
                <strong>5+</strong>
                <span>Years of<br/>Excellence</span>
              </div>
            </div>
          </div>

          {/* Text column */}
          <div className="about__text">
            <span className="section-header__script">About Us</span>
            <h2 className="about__title">
              Where Every Frame<br />
              <span>Tells a Love Story</span>
            </h2>
            <div className="about__divider" />
            <p className="about__lead">
              At WeddingTale, we believe every wedding is a unique story — filled with emotion,
              laughter, tears of joy, and moments that deserve to be frozen in time forever.
            </p>
            <p className="about__body">
              Founded with a passion for storytelling through photography and film, we are a
              team of dedicated artists who bring cinematic vision and heartfelt creativity to
              every assignment. From intimate pre-wedding shoots to grand wedding celebrations
              and cherished post-wedding sessions, we cover it all — end to end.
            </p>
            <p className="about__body">
              Our work extends beyond weddings. We bring the same love and professionalism to
              birthdays, baby showers, naming ceremonies, and every milestone that matters to you.
            </p>
            <div className="about__stats">
              {[
                { n: '500+', l: 'Happy Couples' },
                { n: '200+', l: 'Events Covered' },
                { n: '50K+', l: 'Photos Delivered' },
                { n: '50+',  l: 'Awards Won' },
              ].map(s => (
                <div key={s.l} className="about__stat">
                  <strong>{s.n}</strong>
                  <span>{s.l}</span>
                </div>
              ))}
            </div>
            <a href="#enquiry" className="btn btn--wine">Start Your Story</a>
          </div>
        </div>
      </div>
    </section>
  )
}
