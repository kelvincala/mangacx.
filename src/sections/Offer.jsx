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
    { name: 'B2B SaaS Companies', description: 'Scale support without hiring headaches', color: 'border-emerald-500/60' },
    { name: 'E-commerce Brands', description: 'Handle peak seasons with ease', color: 'border-primary-500/60' },
    { name: 'Professional Services', description: 'Focus on billable work, not support tickets', color: 'border-accent-600/60' },
    { name: 'Startups & Scale-ups', description: 'Enterprise-grade support on a startup budget', color: 'border-red-500/60' }
  ]

  const results = [
    { label: 'Response Time', value: '15 minutes', color: 'bg-emerald-600' },
    { label: 'First Contact Resolution', value: '90%', color: 'bg-primary-500' },
    { label: 'Customer Satisfaction', value: '95%+', color: 'bg-accent-600' },
    { label: 'Cost Savings', value: '40-60%', color: 'bg-slate-900' }
  ]

  return (
    <section id="offer" className="py-32 section-primary relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            The Mangacx CX Operations Suite
          </motion.h2>
          <motion.p
            className="section-subtitle"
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
            className="card p-8 border border-slate-200/40"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">What's Included</h3>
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
                  <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div>
                    <strong className="text-slate-900">{feature}</strong>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="bg-slate-50/60 border border-emerald-500/60 p-6 rounded-lg backdrop-blur-sm">
              <h4 className="font-bold text-slate-900 mb-2">Ready to Transform Your Customer Service?</h4>
              <p className="text-slate-600 text-sm">Book a call to discuss your specific needs and get a customized quote.</p>
            </div>
          </motion.div>

          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="card p-8 border border-slate-200/40">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Who This Is For</h3>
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
                    <strong className="text-slate-900">{client.name}</strong>
                    <p className="text-slate-600 text-sm mt-1">{client.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="card p-8 border border-slate-200/40">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Expected Results</h3>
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
                    <span className="text-slate-600">{result.label}</span>
                    <span className={`font-bold text-white px-3 py-1 rounded-full ${result.color}`}>
                      {result.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              className="card p-8 text-center border border-slate-200/40"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to Get Started?</h3>
              <p className="text-slate-600 mb-6">Schedule your free consultation and discover how we can transform your customer service.</p>
              <motion.button
                className="btn-primary text-lg font-semibold w-full"
                whileHover={{ scale: 1.05, y: -2 }}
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
    </section>
  )
}
