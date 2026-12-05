import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
export default function Tilt({ children, className = '' }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-.5, .5], [6, -6]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(x, [-.5, .5], [-6, 6]), { stiffness: 200, damping: 20 })
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - .5); y.set((e.clientY - r.top) / r.height - .5) }
  return <motion.div className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }} onMouseMove={move}
    onMouseLeave={() => { x.set(0); y.set(0) }} whileHover={{ y: -6 }}>{children}</motion.div>
}
