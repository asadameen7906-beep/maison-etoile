import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X, Instagram, MapPin, Clock, Phone } from 'lucide-react';

export function Header() {
  const [open,setOpen]=useState(false);
  const location=useLocation();
  useEffect(()=>setOpen(false),[location.pathname]);
  return <>
    <div className="topline">AN EXPRESSION OF SEASONAL FINE DINING <i>✳</i> NEW DELHI</div>
    <header className="header">
      <Link to="/" className="brand"><span className="brand-symbol">M<span>É</span></span><span className="brand-word">MAISON ÉTOILE<small>CUISINE · CULTURE · CRAFT</small></span></Link>
      <nav className={open?'nav nav-open':'nav'}>
        <NavLink to="/story">Our story</NavLink><NavLink to="/experience">Experience</NavLink><NavLink to="/menu">The menu</NavLink><NavLink to="/visit">Find us</NavLink>
        <Link className="mobile-book" to="/reserve">Reserve a table <ArrowUpRight size={15}/></Link>
      </nav>
      <Link className="header-book" to="/reserve">Reserve a table <ArrowUpRight size={15}/></Link>
      <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
    </header>
  </>;
}

export function Footer() {
  return <footer className="footer">
    <div className="footer-upper">
      <div className="footer-brand"><span className="brand-symbol">M<span>É</span></span><h3>MAISON ÉTOILE</h3><p>A little wonder, served daily.</p></div>
      <div><span className="eyebrow">COME FIND US</span><p><MapPin size={14}/> 12, The Garden District<br/>New Delhi, India</p><a href="https://maps.google.com/?q=New+Delhi" target="_blank" rel="noreferrer">Get directions ↗</a></div>
      <div><span className="eyebrow">WHEN TO VISIT</span><p><Clock size={14}/> Tuesday — Sunday<br/>12 PM — 3 PM · 7 PM — 11 PM</p></div>
      <div><span className="eyebrow">SAY HELLO</span><p><Phone size={14}/> +91 11 4000 2024</p><a href="mailto:hello@maisonetoile.example">hello@maisonetoile.example ↗</a><a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={14}/> Instagram</a></div>
    </div>
    <div className="footer-lower"><span>© 2026 MAISON ÉTOILE · PORTFOLIO CONCEPT</span><span>MADE WITH INTENTION ✳</span><Link to="/">BACK TO TOP ↑</Link></div>
  </footer>;
}

export function PageFrame({children}) {
  const location=useLocation();
  return <><Header/><AnimatePresence mode="wait"><motion.main key={location.pathname} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.38,ease:"easeOut"}}>{children}</motion.main></AnimatePresence><Footer/></>;
}
