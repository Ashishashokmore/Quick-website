import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import '../styles/Gallery.css'

const TABS = ['All', 'Wedding', 'Pre-Wedding', 'Events', 'Cinematic']

const PHOTOS = [
  { seed: 'wt-g1',  w: 600, h: 800,  cat: 'Wedding',     span: 'tall'  },
  { seed: 'wt-g2',  w: 800, h: 500,  cat: 'Pre-Wedding', span: 'wide'  },
  { seed: 'wt-g3',  w: 600, h: 600,  cat: 'Events',      span: 'sq'    },
  { seed: 'wt-g4',  w: 600, h: 800,  cat: 'Cinematic',   span: 'tall'  },
  { seed: 'wt-g5',  w: 800, h: 500,  cat: 'Wedding',     span: 'wide'  },
  { seed: 'wt-g6',  w: 600, h: 600,  cat: 'Pre-Wedding', span: 'sq'    },
  { seed: 'wt-g7',  w: 600, h: 800,  cat: 'Events',      span: 'tall'  },
  { seed: 'wt-g8',  w: 800, h: 500,  cat: 'Wedding',     span: 'wide'  },
  { seed: 'wt-g9',  w: 600, h: 600,  cat: 'Cinematic',   span: 'sq'    },
  { seed: 'wt-g10', w: 600, h: 800,  cat: 'Pre-Wedding', span: 'tall'  },
  { seed: 'wt-g11', w: 800, h: 500,  cat: 'Wedding',     span: 'wide'  },
  { seed: 'wt-g12', w: 600, h: 600,  cat: 'Events',      span: 'sq'    },
]

export default function Gallery() {
  const [ref, visible] = useInView(0.05)
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = active === 'All' ? PHOTOS : PHOTOS.filter(p => p.cat === active)

  return (
    <section id="gallery" className="section section--alt gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-header__script">Our Portfolio</span>
          <h2 className="section-header__title">Visual <span>Stories</span></h2>
          <div className="section-header__line" />
          <p className="section-header__sub">
            A glimpse into the love stories and celebrations we've had the honour to capture.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="gallery__tabs">
          {TABS.map(t => (
            <button
              key={t}
              className={`gallery__tab ${active === t ? 'gallery__tab--active' : ''}`}
              onClick={() => setActive(t)}
            >{t}</button>
          ))}
        </div>

        {/* Grid */}
        <div ref={ref} className="gallery__grid">
          {filtered.map((p, i) => (
            <div
              key={p.seed}
              className={`gallery__item gallery__item--${p.span} fade-in ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${(i % 6) * 0.07}s` }}
              onClick={() => setLightbox(p)}
            >
              <img
                src={`https://picsum.photos/seed/${p.seed}/${p.w}/${p.h}`}
                alt={`${p.cat} photo`}
                loading="lazy"
              />
              <div className="gallery__item-overlay">
                <span className="gallery__item-cat">{p.cat}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery__cta">
          <a href="#enquiry" className="btn btn--wine">Book Your Session</a>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox__close" onClick={() => setLightbox(null)}>✕</button>
          <img
            src={`https://picsum.photos/seed/${lightbox.seed}/1200/800`}
            alt="Gallery"
            onClick={e => e.stopPropagation()}
          />
          <span className="lightbox__label">{lightbox.cat}</span>
        </div>
      )}
    </section>
  )
}
