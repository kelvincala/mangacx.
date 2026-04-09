import { motion } from 'framer-motion'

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
    <section id="easy-quick-safe" className="py-32 section-alternate relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="section-header">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Simple, Fast, and Risk-Free
          </motion.h2>
          <motion.p
            className="section-subtitle"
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
              className="card p-8 text-center border border-slate-200/40"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{benefit.title}</h3>
              <p className="text-slate-600 mb-6">{benefit.description}</p>
              <div className="bg-slate-50/60 border-l-4 border-primary-600/60 p-4 rounded-lg backdrop-blur-sm">
                <p className="text-sm text-slate-600 font-medium">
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
            Get Started Risk-Free
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
