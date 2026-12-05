import { motion } from 'framer-motion'
export default function Reveal({ children, delay = 0, y = 40, className = '', as = 'div' }) {
  const M = motion[as]
  return <M className={className} initial={{ opacity: 0, y, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: .8, delay, ease: [.2, .7, .2, 1] }}>{children}</M>
}
