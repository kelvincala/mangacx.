import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import FeatureCard from '../components/FeatureCard'

export default function Problem() {
  const problems = [
    {
      icon: '⏱️',
      title: 'Slow Response Times',
      description: 'Customers expect answers in minutes, not hours. Every delay increases frustration and churn risk.',
      cost: '89% of customers switch brands after just one poor service experience.'
    },
    {
      icon: '🔄',
      title: 'Inconsistent Quality',
      description: 'Every customer gets a different experience. No standardized processes means unpredictable results.',
      cost: 'Inconsistent service damages your brand reputation and customer loyalty.'
    },
    {
      icon: '💰',
      title: 'High Operational Costs',
      description: 'Hiring, training, and retaining support staff drains your budget and management time.',
      cost: 'Average cost to hire a support agent: $4,000. Average turnover rate: 30-45%.'
    },
    {
      icon: '📈',
      title: 'Scaling Challenges',
      description: 'As you grow, your support needs explode. Hiring fast enough is nearly impossible.',
      cost: 'Missed opportunities and frustrated customers during growth periods.'
    }
  ]

  return (
    <AnimatedSection id="problem" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-premium-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            The Customer Service Problem Costing You Growth
          </motion.h2>
          <motion.p
            className="text-xl text-premium-muted max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            If you're experiencing any of these, you're losing customers and revenue every day.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              className="premium-card p-8 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-5xl mb-4">{problem.icon}</div>
              <h3 className="text-2xl font-bold text-premium-text mb-4">{problem.title}</h3>
              <p className="text-premium-muted mb-6">{problem.description}</p>
              <div className="bg-premium-surface border-l-4 border-premium-red p-4 rounded-lg">
                <p className="text-sm text-premium-muted font-medium">
                  <strong>The Cost:</strong> {problem.cost}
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
          <p className="text-xl text-premium-muted mb-8">Sound familiar? You're not alone. But there's a better way.</p>
          <motion.button
            className="premium-button text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400 }}
            onClick={() => {
              const section = document.getElementById('solution');
              if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            Discover the Solution
          </motion.button>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}