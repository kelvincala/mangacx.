import { motion } from 'framer-motion'

export default function AnimatedText({ children, className = '', delay = 0, as = 'p', ...props }) {
  const Component = as
  
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      {...props}
    >
      <Component>{children}</Component>
    </motion.div>
  )
}