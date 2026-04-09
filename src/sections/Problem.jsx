import { motion } from 'framer-motion'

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
    <section id="problem" className="py-32 section-alternate relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="section-header">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            The Customer Service Problem Costing You Growth
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            If you're experiencing any of these, you're losing customers and revenue every day.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              className="card p-8 text-center border border-slate-200/40"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-5xl mb-6">{problem.icon}</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{problem.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{problem.description}</p>
              <div className="bg-red-50/60 border-l-4 border-red-500/60 p-4 rounded-lg backdrop-blur-sm">
                <p className="text-sm text-slate-600 font-medium">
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
          <p className="text-xl text-slate-600 mb-8">Sound familiar? You're not alone. But there's a better way.</p>
          <motion.button
            className="btn-primary text-lg font-semibold"
            whileHover={{ scale: 1.05, y: -2 }}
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
    </section>
  )
}
