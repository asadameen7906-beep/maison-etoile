import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Menu, X, Instagram, MapPin, Clock, Phone, ChevronDown } from 'lucide-react';

const photos = {
  hero: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=90',
  dish1: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85',
  dish2: 'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=1100&q=85',
  dish3: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1100&q=85',
  room: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=85',
  chef: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=85'
};

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const submitReservation = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="site-shell">
      <div className="announcement">AN EXPRESSION OF SEASONAL FINE DINING <span>·</span> OPEN TUESDAY — SUNDAY</div>
      <header className="header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Maison Étoile home">
          <span className="brand-mark">M<span>É</span></span>
          <span className="brand-name">MAISON ÉTOILE<small>CUISINE · CULTURE · CRAFT</small></span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#story" onClick={closeMenu}>Our story</a>
          <a href="#experience" onClick={closeMenu}>The experience</a>
          <a href="#menu" onClick={closeMenu}>Menu</a>
          <a href="#visit" onClick={closeMenu}>Find us</a>
          <a className="nav-mobile-cta" href="#reserve" onClick={closeMenu}>Reserve a table <ArrowUpRight size={15}/></a>
        </nav>
        <a className="header-cta" href="#reserve">Reserve a table <ArrowUpRight size={15}/></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-image" style={{ backgroundImage: `url(${photos.hero})` }} />
          <div className="hero-shade" />
          <div className="hero-content">
            <motion.p className="eyebrow light" initial="hidden" animate="visible" variants={reveal}>A PLACE AT THE TABLE</motion.p>
            <motion.h1 initial="hidden" animate="visible" variants={reveal} transition={{ delay: .12 }}>A taste of<br/><em>the extraordinary.</em></motion.h1>
            <motion.p className="hero-copy" initial="hidden" animate="visible" variants={reveal} transition={{ delay: .24 }}>An intimate expression of season, place and the pleasure of being together.</motion.p>
            <motion.div initial="hidden" animate="visible" variants={reveal} transition={{ delay: .36 }}>
              <a className="button button-gold" href="#experience">Discover our world <ArrowUpRight size={16}/></a>
            </motion.div>
          </div>
          <div className="hero-bottom"><span>EST. MMXXIV</span><span>NEW DELHI · INDIA</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="intro section-pad" id="story">
          <motion.div className="intro-label" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <span className="eyebrow">01 / OUR PHILOSOPHY</span>
            <span className="tiny-line"/>
          </motion.div>
          <motion.div className="intro-main" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <h2>Good food is a<br/><em>language of its own.</em></h2>
            <div className="intro-bottom">
              <p>At Maison Étoile, every detail has a reason. We bring thoughtful ingredients, modern technique and a sense of wonder to the table — creating moments that linger long after the last course.</p>
              <a className="text-link" href="#experience">The story behind the table <ArrowUpRight size={16}/></a>
            </div>
          </motion.div>
          <div className="intro-stamp">MAISON<br/>ÉTOILE <span>✳</span></div>
        </section>

        <section className="experience" id="experience">
          <div className="experience-photo" style={{ backgroundImage: `url(${photos.room})` }} />
          <div className="experience-panel">
            <span className="eyebrow">02 / THE EXPERIENCE</span>
            <h2>Not simply<br/>a meal. <em>A moment.</em></h2>
            <p>Come as you are. Stay a little longer. Our dining room is a warm, considered space where the pace softens, conversations unfold and every course has its own story.</p>
            <a className="text-link light-link" href="#visit">Step inside <ArrowUpRight size={16}/></a>
            <span className="panel-index">01 — 03</span>
          </div>
        </section>

        <section className="signature section-pad" id="menu">
          <div className="section-heading">
            <div><span className="eyebrow">03 / FROM OUR KITCHEN</span><h2>A few <em>signatures.</em></h2></div>
            <a className="text-link" href="#reserve">Explore the menu <ArrowUpRight size={16}/></a>
          </div>
          <div className="dish-grid">
            <motion.article className="dish-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <div className="dish-image"><img src={photos.dish1} alt="Seasonal garden-inspired dish" /><span>01</span></div>
              <div className="dish-meta"><h3>Garden in Bloom</h3><span>SEASONAL · VEGETARIAN</span></div>
              <p>Market vegetables, delicate herbs, bright citrus.</p>
            </motion.article>
            <motion.article className="dish-card dish-offset" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <div className="dish-image"><img src={photos.dish2} alt="Artfully plated chef's creation" /><span>02</span></div>
              <div className="dish-meta"><h3>The Chef's Canvas</h3><span>HOUSE SIGNATURE</span></div>
              <p>A changing composition inspired by the season.</p>
            </motion.article>
            <motion.article className="dish-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <div className="dish-image"><img src={photos.dish3} alt="Contemporary fine dining plate" /><span>03</span></div>
              <div className="dish-meta"><h3>Golden Hour</h3><span>FROM THE TASTING MENU</span></div>
              <p>Layered textures, slow warmth, a little surprise.</p>
            </motion.article>
          </div>
          <p className="menu-note">Our menu follows the seasons. Dishes and ingredients may change to make room for what is at its best.</p>
        </section>

        <section className="chef-section">
          <div className="chef-image"><img src={photos.chef} alt="Chef at work in the kitchen" /></div>
          <div className="chef-copy">
            <span className="eyebrow">04 / THE HAND BEHIND THE CRAFT</span>
            <h2>Curiosity is<br/>our <em>secret ingredient.</em></h2>
            <p>Our kitchen is guided by a simple belief: respect the ingredient, trust the process and never stop being curious. The result is food that feels both familiar and entirely new.</p>
            <div className="chef-signature">With intention, always.</div>
          </div>
        </section>

        <section className="reservation section-pad" id="reserve">
          <div className="reservation-heading">
            <span className="eyebrow">05 / YOUR TABLE AWAITS</span>
            <h2>Make an evening<br/><em>of it.</em></h2>
            <p>Some moments deserve to be savoured. We'd love to save you a seat.</p>
          </div>
          <form className="reservation-form" onSubmit={submitReservation}>
            <label>Your name<input required name="name" placeholder="Full name" /></label>
            <label>Email address<input required type="email" name="email" placeholder="you@example.com" /></label>
            <div className="form-row">
              <label>Date<input required type="date" name="date" /></label>
              <label>Guests<select name="guests" defaultValue="2"><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5 guests</option><option value="6">6 guests</option></select></label>
            </div>
            <label>Preferred time<select name="time" defaultValue=""><option value="" disabled>Select a time</option><option>6:00 PM</option><option>6:30 PM</option><option>7:00 PM</option><option>7:30 PM</option><option>8:00 PM</option><option>8:30 PM</option><option>9:00 PM</option></select></label>
            <button className="button button-gold submit-button" type="submit">{sent ? 'Request received' : 'Request a reservation'} <ArrowUpRight size={16}/></button>
            <small>{sent ? 'Thank you. This demo form is local only; no reservation has been sent.' : 'This is a website demo. Submitting the form will show a confirmation, but will not contact the restaurant.'}</small>
          </form>
        </section>
      </main>

      <footer className="footer" id="visit">
        <div className="footer-top">
          <div className="footer-brand"><span className="brand-mark">M<span>É</span></span><h2>MAISON ÉTOILE</h2><p>A little wonder, served daily.</p></div>
          <div className="footer-col"><span className="eyebrow">COME FIND US</span><p><MapPin size={15}/> 12, The Garden District<br/>New Delhi, India</p><a href="https://maps.google.com/?q=New+Delhi" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14}/></a></div>
          <div className="footer-col"><span className="eyebrow">WHEN TO VISIT</span><p><Clock size={15}/> Tue — Sun<br/>12:00 PM — 3:00 PM<br/>7:00 PM — 11:00 PM</p></div>
          <div className="footer-col"><span className="eyebrow">SAY HELLO</span><p><Phone size={15}/> +91 11 4000 2024</p><a href="mailto:hello@maisonetoile.example">hello@maisonetoile.example <ArrowUpRight size={14}/></a><a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={14}/> Instagram</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 MAISON ÉTOILE. A PORTFOLIO CONCEPT.</span><span>MADE WITH CARE <b>✳</b></span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </div>
  );
}

export default App;
