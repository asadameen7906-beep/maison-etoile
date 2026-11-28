import { useState } from 'react';
import { PageIntro, Reveal } from '../components/Motion';
const items=[
 {cat:'To begin',name:'A first impression',desc:'Seasonal amuse-bouche, a small hello from our kitchen',price:'Complimentary'},
 {cat:'To begin',name:'The garden, briefly',desc:'Young leaves, stone fruit, cultured cream, garden herbs',price:'₹ 850'},
 {cat:'From the kitchen',name:'Ember & earth',desc:'Fire-kissed vegetables, smoked aubergine, toasted seed',price:'₹ 1,450'},
 {cat:'From the kitchen',name:'The day’s catch',desc:'Market fish, fennel, saffron broth, preserved lemon',price:'₹ 1,950'},
 {cat:'From the kitchen',name:'A slower kind of Sunday',desc:'Slow-braised seasonal produce, silky jus, crisp potato',price:'₹ 1,750'},
 {cat:'Something sweet',name:'Golden hour',desc:'Vanilla crémeux, poached pear, brown butter crumb',price:'₹ 750'},
 {cat:'Something sweet',name:'A little chocolate',desc:'Dark chocolate, olive oil, sea salt, warm biscuit',price:'₹ 800'}
];
const cats=['All','To begin','From the kitchen','Something sweet'];
export default function Menu(){const [active,setActive]=useState('All');const filtered=active==='All'?items:items.filter(i=>i.cat===active);return <>
 <PageIntro eyebrow="A MENU THAT MOVES WITH THE SEASONS / 03" title={<>Curated with<br/><em>curiosity.</em></>} subtitle="A glimpse into our kitchen. The menu changes with the season and the ingredients that inspire us."/>
 <section className="menu-page section-wrap"><div className="menu-tabs">{cats.map(c=><button key={c} className={active===c?'active':''} onClick={()=>setActive(c)}>{c}</button>)}</div><div className="menu-layout"><div className="menu-list">{filtered.map((item,i)=><Reveal className="menu-item" key={item.name} delay={i*.045}><div><span className="menu-category">{item.cat}</span><h3>{item.name}</h3><p>{item.desc}</p></div><span className="menu-price">{item.price}</span></Reveal>)}</div><div className="menu-aside"><img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=90" alt="Seasonal plated dish"/><p>GOOD THINGS TAKE THEIR TIME.</p><small>Our kitchen works with the seasons. Please let our team know about dietary requirements when booking.</small></div></div><p className="menu-disclaimer">All dishes and prices shown are illustrative portfolio content, not a live restaurant menu.</p></section>
 </>}
