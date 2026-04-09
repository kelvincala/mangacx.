import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

export default function Guarantee() {
  const guarantees = [
    {
      icon: '✅',
      title: 'No-Risk Trial',
      description: 'Test our service with zero commitment'
    },
    {
      icon: '📈',
      title: 'Proven Results',
      description: 'Measurable improvements or your money back'
    },
    {
      icon: '🔒',
      title: 'Secure Partnership',
      description: 'Your success is our business model'
    }
  ]

  const commitments = [
    { number: '1', title: '15-Minute Response Time', description: 'Average response time guarantee' },
    { number: '2', title: '90% First Contact Resolution', description: 'Issue resolved on first interaction' },
    { number: '3', title: '95% Customer Satisfaction', description: 'Customer satisfaction guarantee' },
    { number: '4', title: '30-Day Money Back', description: 'If not satisfied, no questions asked' }
  ]

  return (
    <AnimatedSection id="guarantee" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-premium-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Our Risk-Free Guarantee
          </motion.h2>
          <motion.p
            className="text-xl text-premium-muted max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            We're so confident in our service, we offer a performance guarantee.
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
            <h3 className="text-3xl font-bold text-premium-text mb-6">30-Day Satisfaction Guarantee</h3>
            <p className="text-lg text-premium-muted mb-8">
              If you're not satisfied with our service within the first 30 days, we'll part ways with no questions asked. Your satisfaction is our priority.
            </p>
            
            <div className="space-y-6">
              {guarantees.map((guarantee, index) => (
                <motion.div
                  key={guarantee.title}
                  className="premium-card p-6 flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="w-12 h-12 bg-premium-accent text-white rounded-lg flex items-center justify-content-center text-xl font-bold">
                    {guarantee.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-premium-text mb-2">{guarantee.title}</h4>
                    <p className="text-premium-muted">{guarantee.description}</p>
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
            <h3 className="text-2xl font-bold text-premium-text mb-6 text-center">Our Commitment</h3>
            <div className="space-y-4">
              {commitments.map((commitment, index) => (
                <motion.div
                  key={commitment.title}
                  className="bg-white p-4 rounded-lg"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-premium-accent text-white rounded-full flex items-center justify-content-center font-bold text-sm">
                      {commitment.number}
                    </div>
                    <div>
                      <h4 className="font-semibold text-premium-text">{commitment.title}</h4>
                      <p className="text-sm text-premium-muted">{commitment.description}</p>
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
              const section = document.getElementById('urgency');
              if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            Claim Your Spot
          </motion.button>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}