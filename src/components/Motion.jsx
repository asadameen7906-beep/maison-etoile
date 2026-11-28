import { motion } from 'framer-motion';

export const rise = {
  hidden: { opacity: 0, y: 42, filter: 'blur(7px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: .85, ease: [0.22, 1, 0.36, 1] } }
};
export function Reveal({ children, className = '', delay = 0, ...props }) {
  return <motion.div className={className} variants={rise} initial="hidden" whileInView="visible"
    viewport={{ once: true, amount: .18 }} transition={{ delay }} {...props}>{children}</motion.div>;
}
export function PageIntro({ eyebrow, title, subtitle }) {
  return <section className="page-intro">
    <motion.span className="eyebrow" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.7}}>{eyebrow}</motion.span>
    <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.12,ease:[.22,1,.36,1]}}>{title}</motion.h1>
    {subtitle && <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.25}}>{subtitle}</motion.p>}
  </section>;
}
