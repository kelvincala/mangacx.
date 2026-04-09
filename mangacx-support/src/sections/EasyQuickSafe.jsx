import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

export default function EasyQuickSafe() {
  const benefits = [
    {
      icon: '⚡',
      title: 'Quick Onboarding',
      description: 'We\'re operational within 48 hours of sign-up. No lengthy training or setup required.',
      detail: 'Day 1: Setup • Day 2: Go Live'
    },
    {
      icon: '🛡️',
      title: 'Zero Risk',
      description: '30-day satisfaction guarantee. If you\'re not seeing results, we\'ll part ways with no questions asked.',
      detail: 'Proven results or your money back'
    },
    {
      icon: '🔄',
      title: 'Seamless Integration',
      description: 'Works with your existing tools and processes. No disruption to your current workflow.',
      detail: 'Integrates with all major platforms'
    }
  ]

  return (
    <AnimatedSection id="easy-quick-safe" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-premium-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Simple, Fast, and Risk-Free
          </motion.h2>
          <motion.p
            className="text-xl text-premium-muted max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Getting started takes less time than hiring one person.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="premium-card p-8 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-2xl font-bold text-premium-text mb-4">{benefit.title}</h3>
              <p className="text-premium-muted mb-6">{benefit.description}</p>
              <div className="bg-premium-surface border-l-4 border-premium-accent p-4 rounded-lg">
                <p className="text-sm text-premium-muted font-medium">
                  <strong>Timeline:</strong> {benefit.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.button
            className="premium-button text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400 }}
            onClick={() => {
              const section = document.getElementById('offer');
              if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            Get Started Risk-Free
          </motion.button>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}