import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

export default function Offer() {
  const features = [
    '24/7 Multichannel Support',
    '15-Minute Response Guarantee',
    'Dedicated CX Team',
    'AI-Powered Efficiency',
    'Monthly Performance Reports',
    'Priority Escalation'
  ]

  const targetClients = [
    { name: 'B2B SaaS Companies', description: 'Scale support without hiring headaches', color: 'border-premium-accent' },
    { name: 'E-commerce Brands', description: 'Handle peak seasons with ease', color: 'border-premium-accent2' },
    { name: 'Professional Services', description: 'Focus on billable work, not support tickets', color: 'border-premium-accent3' },
    { name: 'Startups & Scale-ups', description: 'Enterprise-grade support on a startup budget', color: 'border-premium-red' }
  ]

  const results = [
    { label: 'Response Time', value: '15 minutes', color: 'bg-premium-accent' },
    { label: 'First Contact Resolution', value: '90%', color: 'bg-premium-accent2' },
    { label: 'Customer Satisfaction', value: '95%+', color: 'bg-premium-accent3' },
    { label: 'Cost Savings', value: '40-60%', color: 'bg-premium-text' }
  ]

  return (
    <AnimatedSection id="offer" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-premium-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            The Mangacx CX Operations Suite
          </motion.h2>
          <motion.p
            className="text-xl text-premium-muted max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Our premium customer service solution designed for growing businesses.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            className="premium-card p-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-premium-text mb-6">What's Included</h3>
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  className="flex items-center space-x-4 p-4 bg-white rounded-lg"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="w-8 h-8 bg-premium-accent text-white rounded-full flex items-center justify-content-center font-bold">
                    ✓
                  </div>
                  <div>
                    <strong className="text-premium-text">{feature}</strong>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="bg-premium-surface border border-premium-accent p-6 rounded-lg">
              <h4 className="font-bold text-premium-text mb-2">Ready to Transform Your Customer Service?</h4>
              <p className="text-premium-muted text-sm">Book a call to discuss your specific needs and get a customized quote.</p>
            </div>
          </motion.div>

          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="premium-card p-8">
              <h3 className="text-2xl font-bold text-premium-text mb-6">Who This Is For</h3>
              <div className="space-y-4">
                {targetClients.map((client, index) => (
                  <motion.div
                    key={client.name}
                    className={`p-4 rounded-lg ${client.color} border-l-4`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <strong className="text-premium-text">{client.name}</strong>
                    <p className="text-premium-muted text-sm mt-1">{client.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="premium-card p-8">
              <h3 className="text-2xl font-bold text-premium-text mb-6">Expected Results</h3>
              <div className="space-y-4">
                {results.map((result, index) => (
                  <motion.div
                    key={result.label}
                    className="flex justify-between items-center p-4 bg-white rounded-lg"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <span className="text-premium-muted">{result.label}</span>
                    <span className={`font-bold ${result.color === 'bg-premium-text' ? 'text-premium-text' : 'text-white'} px-3 py-1 rounded-full`} style={{ backgroundColor: result.color === 'bg-premium-text' ? '#08060d' : undefined }}>
                      {result.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              className="premium-card p-8 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-premium-text mb-4">Ready to Get Started?</h3>
              <p className="text-premium-muted mb-6">Schedule your free consultation and discover how we can transform your customer service.</p>
              <motion.button
                className="premium-button text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg w-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400 }}
                onClick={() => {
                  const section = document.getElementById('guarantee');
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                Book Your Strategy Call
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}