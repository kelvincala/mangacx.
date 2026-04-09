import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

export default function Solution() {
  const solutions = [
    {
      icon: '🤖',
      title: 'Smart Triage',
      description: 'AI analyzes every request and routes it to the right specialist in seconds, not minutes.',
      color: 'bg-premium-accent'
    },
    {
      icon: '👥',
      title: 'Dedicated Specialists',
      description: 'Your account gets a team of trained professionals who know your business inside and out.',
      color: 'bg-premium-accent2'
    },
    {
      icon: '📊',
      title: 'Continuous Optimization',
      description: 'We constantly analyze performance and refine our approach for better results.',
      color: 'bg-premium-accent3'
    }
  ]

  const processSteps = [
    { number: '1', title: 'Instant Analysis', description: 'AI analyzes your request in milliseconds' },
    { number: '2', title: 'Smart Routing', description: 'Perfect match to the right specialist' },
    { number: '3', title: 'Human Resolution', description: 'Personalized solution from your dedicated team' },
    { number: '4', title: 'Continuous Learning', description: 'System improves with every interaction' }
  ]

  return (
    <AnimatedSection id="solution" className="py-20 bg-premium-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-premium-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Our Proven Customer Service Solution
          </motion.h2>
          <motion.p
            className="text-xl text-premium-muted max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            How we deliver enterprise-grade support without the enterprise complexity.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold text-premium-text mb-6">AI-Powered Triage + Human Expertise</h3>
            <p className="text-lg text-premium-muted mb-8">
              Our proprietary system combines cutting-edge AI with experienced human specialists to deliver the perfect balance of speed and empathy.
            </p>
            
            <div className="space-y-6">
              {solutions.map((solution, index) => (
                <motion.div
                  key={solution.title}
                  className="premium-card p-6 flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className={`w-12 h-12 ${solution.color} text-white rounded-lg flex items-center justify-content-center text-xl font-bold`}>
                    {solution.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-premium-text mb-2">{solution.title}</h4>
                    <p className="text-premium-muted">{solution.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="premium-card p-8"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-premium-text mb-6 text-center">The Mangacx Process</h3>
            <div className="space-y-4">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  className="bg-white p-4 rounded-lg"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-premium-accent text-white rounded-full flex items-center justify-content-center font-bold text-sm">
                      {step.number}
                    </div>
                    <div>
                      <h4 className="font-semibold text-premium-text">{step.title}</h4>
                      <p className="text-sm text-premium-muted">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="text-center"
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
            See Our Offer
          </motion.button>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}