import { motion } from 'framer-motion'

export default function Proof() {
  const proofPoints = [
    {
      icon: '📊',
      title: 'Transparent Reporting',
      description: 'Weekly and monthly reports show exactly what we\'re delivering. No black boxes, no guesswork.',
      detail: 'Real-time dashboards and detailed analytics'
    },
    {
      icon: '🔒',
      title: 'Security First',
      description: 'Enterprise-grade security protocols protect your data and customer information at every step.',
      detail: 'SOC 2, GDPR, HIPAA compliance available'
    },
    {
      icon: '🔄',
      title: 'Continuous Improvement',
      description: 'We don\'t just maintain service levels—we constantly optimize for better results and lower costs.',
      detail: 'Monthly optimization reviews included'
    },
    {
      icon: '👥',
      title: 'Dedicated Partnership',
      description: 'You get a dedicated account manager who understands your business and advocates for your success.',
      detail: 'Weekly check-ins and strategic planning'
    }
  ]

  return (
    <section id="proof" className="py-32 section-alternate relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Why Teams Choose Mangacx
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Our process and commitment speak louder than testimonials.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {proofPoints.map((proof, index) => (
            <motion.div
              key={proof.title}
              className="card p-8 text-center border border-slate-200/40"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-5xl mb-4">{proof.icon}</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{proof.title}</h3>
              <p className="text-slate-600 mb-6">{proof.description}</p>
              <div className="bg-slate-50/60 border-l-4 border-emerald-500/60 p-4 rounded-lg backdrop-blur-sm">
                <p className="text-sm text-slate-600 font-medium">
                  {proof.detail}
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
          <p className="text-xl text-slate-600 mb-8">Our track record speaks for itself. Let's build yours together.</p>
          <motion.button
            className="btn-primary text-lg font-semibold"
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
            Start Your Success Story
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
