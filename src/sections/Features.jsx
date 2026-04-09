import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import FeatureCard from '../components/FeatureCard'

export default function Features() {
  const features = [
    {
      icon: '🕒',
      title: '24/7 Customer Assistance',
      description: 'Round-the-clock support to ensure you never feel alone. Our team is always ready to help.'
    },
    {
      icon: '💬',
      title: 'Multichannel Support',
      description: 'Reach us via chat, email, or phone. We meet you where you are most comfortable.'
    },
    {
      icon: '⚡',
      title: 'Fast Issue Resolution',
      description: 'Quick response times and efficient solutions to get you back on track immediately.'
    },
    {
      icon: '👥',
      title: 'Dedicated Support Team',
      description: 'Personalized attention from experts who know your needs and history.'
    }
  ]

  return (
    <AnimatedSection id="services" className="py-20 bg-premium-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-premium-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Premium Support Services
          </motion.h2>
          <motion.p
            className="text-xl text-premium-muted max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Experience customer service that goes beyond expectations. We're committed to your success.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="premium-card p-8">
            <div className="text-4xl font-bold text-premium-accent mb-2">24/7</div>
            <div className="text-premium-muted font-semibold">Availability</div>
            <p className="text-sm text-premium-muted mt-2">Always here when you need us</p>
          </div>
          <div className="premium-card p-8">
            <div className="text-4xl font-bold text-premium-accent2 mb-2">5 min</div>
            <div className="text-premium-muted font-semibold">Average Response</div>
            <p className="text-sm text-premium-muted mt-2">Quick answers to your questions</p>
          </div>
          <div className="premium-card p-8">
            <div className="text-4xl font-bold text-premium-accent3 mb-2">98%</div>
            <div className="text-premium-muted font-semibold">Customer Satisfaction</div>
            <p className="text-sm text-premium-muted mt-2">Happy customers, every time</p>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}