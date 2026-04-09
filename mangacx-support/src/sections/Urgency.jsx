import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

export default function Urgency() {
  const reasons = [
    {
      icon: '🎯',
      title: 'Quality Over Quantity',
      description: 'We prioritize exceptional service over volume'
    },
    {
      icon: '⚡',
      title: 'Fast Onboarding',
      description: 'Priority onboarding for early commitments'
    },
    {
      icon: '🏆',
      title: 'Priority Support',
      description: 'Early clients receive priority during peak times'
    }
  ]

  return (
    <AnimatedSection id="urgency" className="py-20 bg-premium-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-premium-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Act Now - Limited Capacity
          </motion.h2>
          <motion.p
            className="text-xl text-premium-muted max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            We maintain quality by limiting our client capacity. Don't miss your opportunity.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold text-premium-text mb-6">Why We Limit Capacity</h3>
            <p className="text-lg text-premium-muted mb-8">
              To maintain our 15-minute response guarantee and 90% first-contact resolution rate, we can only serve a limited number of clients at our standard capacity.
            </p>
            
            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  className="premium-card p-6 flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="w-12 h-12 bg-premium-accent text-white rounded-lg flex items-center justify-content-center text-xl font-bold">
                    {reason.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-premium-text mb-2">{reason.title}</h4>
                    <p className="text-premium-muted">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="premium-card p-8 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-3 h-3 bg-premium-red rounded-full animate-pulse"></div>
              <span className="text-premium-muted font-medium">Currently Accepting New Clients</span>
            </div>
            
            <h3 className="text-2xl font-bold text-premium-text mb-6">Limited Spots Available</h3>
            <p className="text-premium-muted mb-8">We have capacity for 3-5 new clients this month. Once filled, we'll open a waiting list.</p>
            
            <div className="text-left mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-premium-muted">Monthly Capacity</span>
                <span className="font-bold">100%</span>
              </div>
              <div className="w-full h-3 bg-premium-border rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-gradient-to-r from-premium-accent to-premium-amber rounded-full"></div>
              </div>
              <div className="text-right mt-2">
                <span className="text-sm text-premium-muted">75% filled - 3 spots remaining</span>
              </div>
            </div>
            
            <div className="bg-premium-surface border border-premium-red p-6 rounded-lg">
              <h4 className="font-bold text-premium-text mb-2">Act Now</h4>
              <p className="text-premium-muted text-sm">Schedule your call today to secure your spot</p>
            </div>
          </motion.div>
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
              const section = document.getElementById('final-cta');
              if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            Book Your Strategy Call Now
          </motion.button>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}