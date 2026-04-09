import { motion } from 'framer-motion'

export default function Solution() {
  const solutions = [
    {
      icon: '🤖',
      title: 'Smart Triage',
      description: 'AI analyzes every request and routes it to the right specialist in seconds, not minutes.',
      color: 'bg-primary-600'
    },
    {
      icon: '👥',
      title: 'Dedicated Specialists',
      description: 'Your account gets a team of trained professionals who know your business inside and out.',
      color: 'bg-slate-600'
    },
    {
      icon: '📊',
      title: 'Continuous Optimization',
      description: 'We constantly analyze performance and refine our approach for better results.',
      color: 'bg-accent-600'
    }
  ]

  const processSteps = [
    { number: '1', title: 'Instant Analysis', description: 'AI analyzes your request in milliseconds' },
    { number: '2', title: 'Smart Routing', description: 'Perfect match to the right specialist' },
    { number: '3', title: 'Human Resolution', description: 'Personalized solution from your dedicated team' },
    { number: '4', title: 'Continuous Learning', description: 'System improves with every interaction' }
  ]

  return (
    <section id="solution" className="py-32 section-primary relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="section-header">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Our Proven Customer Service Solution
          </motion.h2>
          <motion.p
            className="section-subtitle"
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
            <h3 className="text-3xl font-bold text-slate-900 mb-6">AI-Powered Triage + Human Expertise</h3>
            <p className="text-lg text-slate-600 mb-8">
              Our proprietary system combines cutting-edge AI with experienced human specialists to deliver the perfect balance of speed and empathy.
            </p>
            
            <div className="space-y-6">
              {solutions.map((solution, index) => (
                <motion.div
                  key={solution.title}
                  className="card p-6 flex items-start space-x-4 border border-slate-200/40"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className={`w-12 h-12 ${solution.color} text-white rounded-lg flex items-center justify-center text-xl font-bold`}>
                    {solution.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">{solution.title}</h4>
                    <p className="text-slate-600">{solution.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="ai-panel p-8 border border-slate-200/40"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">The Mangacx Process</h3>
            <div className="space-y-4">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-slate-200/40"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {step.number}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{step.title}</h4>
                      <p className="text-sm text-slate-600">{step.description}</p>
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
            className="btn-primary text-lg font-semibold"
            whileHover={{ scale: 1.05, y: -2 }}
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
    </section>
  )
}
