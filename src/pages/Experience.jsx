import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro, Reveal } from '../components/Motion';
export default function Experience(){return <>
 <PageIntro eyebrow="THE ART OF AN EVENING / 02" title={<>Time well<br/><em>tasted.</em></>} subtitle="A thoughtful rhythm from the first welcome to the last little something."/>
 <section className="experience-wide"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=90" alt="Atmospheric restaurant interior"/></section>
 <section className="rituals section-wrap"><Reveal><span className="eyebrow">THE DETAILS MAKE THE MOMENT</span><h2>Three little <em>rituals.</em></h2></Reveal><div className="ritual-grid">{[['01','The welcome','A warm hello, a considered pour and a moment to settle in.'],['02','The discovery','A menu that moves with the seasons, made to be explored at your pace.'],['03','The lingering','No rush to leave. The best part of an evening is often what happens between courses.']].map(x=><Reveal className="ritual-card" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></Reveal>)}</div></section>
 <section className="experience-cta"><Reveal><span className="eyebrow">YOUR EVENING, YOUR WAY</span><h2>Come as you are.<br/><em>Leave a little lighter.</em></h2><Link className="gold-button" to="/reserve">Find your table <ArrowUpRight size={15}/></Link></Reveal></section>
 </>}
