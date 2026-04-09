import { motion } from 'framer-motion'

export default function CategoryCard({ icon, title, description, delay = 0 }) {
  return (
    <AnimatedCard className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group" delay={delay}>
      <div className="flex flex-col items-center text-center space-y-4">
        <motion.div
          className="w-14 h-14 bg-gradient-to-br from-premium-accent2 to-premium-accent3 rounded-xl flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          {icon}
        </motion.div>
        <h3 className="text-lg font-semibold text-premium-text group-hover:text-premium-accent transition-colors duration-300">{title}</h3>
        <p className="text-premium-muted text-sm leading-relaxed">{description}</p>
        <motion.div
          className="w-8 h-8 border-2 border-premium-accent rounded-full flex items-center justify-center group-hover:bg-premium-accent transition-all duration-300"
          whileHover={{ scale: 1.1 }}
        >
          <svg className="w-4 h-4 text-premium-accent group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.div>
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