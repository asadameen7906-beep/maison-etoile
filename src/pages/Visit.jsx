import { PageIntro, Reveal } from '../components/Motion';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
export default function Visit(){return <>
 <PageIntro eyebrow="A LITTLE PLACE TO FIND / 05" title={<>We’ll leave<br/><em>a light on.</em></>} subtitle="Find your way to us. We’ll take care of the rest."/>
 <section className="visit-page section-wrap"><div className="visit-photo"><img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1500&q=85" alt="Restaurant dining space"/></div><div className="visit-details"><Reveal><span className="eyebrow">COME FIND US</span><h2>Maison Étoile</h2><p><MapPin/> 12, The Garden District<br/>New Delhi, India</p><a className="under-link" href="https://maps.google.com/?q=New+Delhi" target="_blank" rel="noreferrer">Open in maps ↗</a></Reveal><Reveal><span className="eyebrow">WHEN TO VISIT</span><p><Clock/> Tuesday — Sunday<br/>Lunch · 12 PM — 3 PM<br/>Dinner · 7 PM — 11 PM</p><p className="muted">Monday · Resting day</p></Reveal><Reveal><span className="eyebrow">SAY HELLO</span><p><Phone/> +91 11 4000 2024</p><p><Mail/> hello@maisonetoile.example</p></Reveal></div></section>
 <p className="visit-note">Maison Étoile is a fictional restaurant concept created for a design portfolio.</p>
 </>}
