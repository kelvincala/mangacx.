import { motion } from 'framer-motion'

export default function AnimatedCard({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      className={`premium-card ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </motion.div>
  )
}