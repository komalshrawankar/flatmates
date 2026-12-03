import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, BedDouble, ChevronLeft, ChevronRight, Heart, MapPin, Phone, Sparkles } from 'lucide-react'
import './App.css'

const photoSlides = [
  { src: '/images/apartment.jpeg', alt: 'Apartment interior' },
  { src: '/images/garden.jpeg', alt: 'Garden area near the flat' },
  { src: '/images/hall.jpeg', alt: 'Shared hall' },
  { src: '/images/hall2.jpeg', alt: 'Another view of the hall' },
  { src: '/images/kitchen.jpeg', alt: 'Kitchen' },
  { src: '/images/mandir.jpeg', alt: 'Prayer area' },
  { src: '/images/washroom.jpeg', alt: 'Washroom' },
]

const contacts = [
  { label: '70589 81324', href: 'tel:7058981324' },
  { label: '98607 87306', href: 'tel:9860787306' },
]

function App() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % photoSlides.length)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Roomie home">
          <span className="brand-mark"><Heart size={17} fill="currentColor" /></span>
          <span>roomie<span className="brand-dot">.</span></span>
        </a>
        <a className="topbar-link" href="#details">
          The details <ArrowDown size={15} />
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={14} /> A room to call your own</span>
          <h1>Looking for a place?<br /><span>We’re looking for you.</span></h1>
          <p className="hero-description">
            Looking for <strong>1 or 2 female flatmates</strong> to share a lovely home in Hadapsar.
          </p>
          <a className="primary-button" href="#contact">
            Find your place <ArrowUpRight size={17} />
          </a>
          <div className="hero-note">
            <span className="note-line" />
            A friendly new chapter starts here
          </div>
        </div>

        <div
          className="hero-visual"
          role="region"
          aria-label={`Photos of the shared home: ${photoSlides[activeSlide].alt}`}
          aria-roledescription="carousel"
        >
          {photoSlides.map((photo, index) => (
            <div
              aria-hidden="true"
              className={`photo-slide${index === activeSlide ? ' is-active' : ''}`}
              key={photo.src}
              style={{ backgroundImage: `url("${photo.src}")` }}
            />
          ))}
          <button
            aria-label="Previous photo"
            className="carousel-arrow carousel-arrow-previous"
            onClick={() => setActiveSlide((current) => (current - 1 + photoSlides.length) % photoSlides.length)}
            type="button"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            aria-label="Next photo"
            className="carousel-arrow carousel-arrow-next"
            onClick={() => setActiveSlide((current) => (current + 1) % photoSlides.length)}
            type="button"
          >
            <ChevronRight size={22} />
          </button>
          <div className="image-label"><span className="image-label-dot" /> YOUR NEXT HOME</div>
          <div className="photo-caption">
            <span>Make yourself</span>
            <strong>at home.</strong>
          </div>
          <div className="slide-controls" aria-label="Choose a photo">
            {photoSlides.map((photo, index) => (
              <button
                aria-label={`Show photo ${index + 1}`}
                aria-pressed={index === activeSlide}
                className={`slide-dot${index === activeSlide ? ' is-active' : ''}`}
                key={photo.src}
                onClick={() => setActiveSlide(index)}
                type="button"
              />
            ))}
          </div>
          <span className="visual-sparkle sparkle-one" aria-hidden="true">✳</span>
          <span className="visual-sparkle sparkle-two" aria-hidden="true">✳</span>
        </div>

        <span className="hero-index">
          {String(activeSlide + 1).padStart(2, '0')} <span /> {String(photoSlides.length).padStart(2, '0')}
        </span>
      </section>

      <section className="details-section" id="details">
        <div className="section-heading">
          <span className="eyebrow dark-eyebrow">THE IMPORTANT BITS</span>
          <h2>Everything you need<br />to know<span className="brand-dot">.</span></h2>
        </div>

        <div className="details-grid">
          <article className="detail-card location-card">
            <div className="detail-icon"><MapPin size={20} /></div>
            <p className="detail-label">THE NEIGHBOURHOOD</p>
            <h3>Sidhivinayak Vihar</h3>
            <p className="detail-subtitle">Satav Nagar, Hadapsar</p>
            <div className="card-bottom"><span>Hadapsar, Pune</span><MapPin size={15} /></div>
          </article>

          <article className="detail-card">
            <div className="detail-icon"><BedDouble size={20} /></div>
            <p className="detail-label">ROOMMATES WANTED</p>
            <h3>1 or 2</h3>
            <p className="detail-subtitle">Female flatmates</p>
            <div className="card-bottom"><span>Come make it home</span><Heart size={15} /></div>
          </article>

          <article className="detail-card price-card">
            <div className="detail-icon"><span className="rupee-icon">₹</span></div>
            <p className="detail-label">MONTHLY RENT</p>
            <h3>₹3,000</h3>
            <p className="detail-subtitle">Deposit: ₹5,000</p>
            <div className="card-bottom"><span>Simple, clear pricing</span><Sparkles size={15} /></div>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <span className="eyebrow"><span className="availability-dot" /> READY WHEN YOU ARE</span>
          <h2>Let’s make this<br />your next home.</h2>
          <p>Interested? Give us a call and let’s talk.</p>
        </div>
        <div className="contact-actions">
          {contacts.map((contact) => (
            <a className="contact-button" href={contact.href} key={contact.href}>
              <span className="phone-icon"><Phone size={17} /></span>
              <span>{contact.label}</span>
              <ArrowUpRight className="contact-arrow" size={17} />
            </a>
          ))}
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark"><Heart size={15} fill="currentColor" /></span>
          <span>roomie<span className="brand-dot">.</span></span>
        </a>
        <span className="footer-credit">Designed by Komal Shrawankar</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </main>
  )
}

export default App
