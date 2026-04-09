import { motion } from 'framer-motion'

export default function FeatureCard({ icon, title, description, delay = 0 }) {
  return (
    <AnimatedCard className="p-6 hover:shadow-xl transition-all duration-300" delay={delay}>
      <div className="flex flex-col items-center text-center space-y-4">
        <motion.div
          className="w-16 h-16 bg-gradient-to-br from-premium-accent to-premium-accent2 rounded-full flex items-center justify-center text-white text-2xl shadow-lg"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          {icon}
        </motion.div>
        <h3 className="text-xl font-semibold text-premium-text">{title}</h3>
        <p className="text-premium-muted leading-relaxed">{description}</p>
      </div>
    </AnimatedCard>
  )
}

// Import AnimatedCard locally since it's in the same file structure
function AnimatedCard({ children, className = '', delay = 0, ...props }) {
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