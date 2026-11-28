import { PageIntro, Reveal } from '../components/Motion';
const image='https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1800&q=85';
export default function Story(){return <>
 <PageIntro eyebrow="THE HEART OF MAISON ÉTOILE / 01" title={<>A story told<br/><em>around a table.</em></>} subtitle="A modern dining house guided by curiosity, generosity and a deep respect for the ingredients we work with."/>
 <section className="story-hero-image"><img src={image} alt="Warm restaurant dining room"/></section>
 <section className="story-body section-wrap"><Reveal><span className="eyebrow">OUR POINT OF VIEW</span><h2>We find the extraordinary<br/>in the <em>everyday.</em></h2></Reveal><Reveal className="story-columns"><p>Maison Étoile began with a simple thought: dining should feel less like an occasion you have to plan for and more like a place you naturally want to return to.</p><p>Our approach is thoughtful, never fussy. We look to the seasons, work with ingredients at their best and let craft do the talking. The room, the service and every plate are part of one considered experience.</p></Reveal></section>
 <section className="story-quote"><span>✳</span><blockquote>“The finest luxury is the feeling of being<br/>welcomed, understood and wonderfully surprised.”</blockquote><small>THE MAISON ÉTOILE PHILOSOPHY</small></section>
 </>}
