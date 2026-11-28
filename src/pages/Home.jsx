import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { Reveal } from '../components/Motion';

const hero='https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=90';
const dishes=[
 ['The quiet garden','A seasonal composition of greens, herbs and citrus.','https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85','01'],
 ['Ember & earth','Slow warmth, delicate smoke and a little surprise.','https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85','02'],
 ['A sweet ending','A final note of texture, light and indulgence.','https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85','03']
];
export default function Home(){
 return <>
  <section className="hero-home">
   <div className="hero-backdrop" style={{backgroundImage:`url(${hero})`}}/>
   <div className="hero-vignette"/>
   <div className="hero-copy">
    <motion.span className="eyebrow" initial={{opacity:0,letterSpacing:8}} animate={{opacity:1,letterSpacing:3}} transition={{duration:1}}>A PLACE AT THE TABLE</motion.span>
    <motion.h1 initial={{opacity:0,y:55}} animate={{opacity:1,y:0}} transition={{duration:1,delay:.15,ease:[.22,1,.36,1]}}>A different<br/>kind of <em>ordinary.</em></motion.h1>
    <motion.p initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.38}}>An intimate expression of season, place and the pleasure of being together.</motion.p>
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.55}}><Link className="gold-button" to="/experience">Enter our world <ArrowUpRight size={16}/></Link></motion.div>
   </div>
   <div className="hero-side-note">SEASONAL MENUS · THOUGHTFUL MOMENTS</div>
   <a className="scroll-cue" href="#first-look"><span>SCROLL TO DISCOVER</span><ArrowDown size={14}/></a>
   <div className="hero-count">01 <i>/</i> 04</div>
  </section>
  <section className="manifesto section-wrap" id="first-look">
   <Reveal><span className="eyebrow">01 / A SMALL INTRODUCTION</span></Reveal>
   <Reveal className="manifesto-content" delay={.1}><h2>Not made to impress.<br/><em>Made to be remembered.</em></h2><div><p>We believe the best evenings happen when everything falls away except what matters: beautiful food, generous company and the rare feeling of being exactly where you should be.</p><Link className="under-link" to="/story">A little about us <ArrowUpRight size={15}/></Link></div></Reveal>
  </section>
  <section className="home-dishes section-wrap">
   <Reveal className="section-title"><div><span className="eyebrow">02 / A TASTE OF MAISON</span><h2>Made with <em>intention.</em></h2></div><Link className="under-link" to="/menu">Explore the menu <ArrowUpRight size={15}/></Link></Reveal>
   <div className="home-dish-grid">{dishes.map((d,i)=><Reveal className={`home-dish dish-${i+1}`} key={d[3]} delay={i*.12}><div className="dish-photo"><img src={d[2]} alt={d[0]}/><span>{d[3]}</span></div><h3>{d[0]}</h3><p>{d[1]}</p></Reveal>)}</div>
  </section>
  <section className="home-feature">
   <div className="feature-image"/>
   <div className="feature-copy"><Reveal><span className="eyebrow">03 / MORE THAN A MEAL</span><h2>Stay for the<br/><em>feeling.</em></h2><p>A room shaped for unhurried evenings, quiet celebrations and conversations that find their own rhythm.</p><Link className="under-link" to="/experience">Discover the experience <ArrowUpRight size={15}/></Link></Reveal></div>
  </section>
  <section className="home-invite section-wrap"><Reveal><span className="eyebrow">04 / WE SAVED YOU A SEAT</span><h2>Make room for<br/><em>something lovely.</em></h2><Link className="gold-button" to="/reserve">Reserve your table <ArrowUpRight size={16}/></Link></Reveal><span className="invite-orbit">MÉ<br/>✳</span></section>
 </>;
}
