import { motion } from 'framer-motion'

export default function FinalCTA() {
  const benefits = [
    '15-minute response guarantee',
    '90% first-contact resolution',
    'Dedicated CX team',
    'AI-powered efficiency'
  ]

  const savings = [
    '40-60% on support costs',
    'Time on hiring and training',
    'Stress from inconsistent quality',
    'Revenue from customer churn'
  ]

  return (
    <section id="final-cta" className="py-32 bg-gradient-to-br from-emerald-600 to-primary-500 text-white relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            className="text-4xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Ready to Transform Your Customer Service?
          </motion.h2>
          
          <motion.p
            className="text-xl lg:text-2xl mb-12 opacity-90"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Stop losing customers to slow, inconsistent support. Get enterprise-grade service without the enterprise complexity.
          </motion.p>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl border border-white/20">
              <h3 className="text-2xl font-bold mb-6 text-center">What You Get</h3>
              <ul className="space-y-4 text-left">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-white rounded-full shadow-lg"></span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl border border-white/20">
              <h3 className="text-2xl font-bold mb-6 text-center">What You Save</h3>
              <ul className="space-y-4 text-left">
                {savings.map((saving, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-white rounded-full shadow-lg"></span>
                    <span>{saving}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.button
              className="bg-white text-emerald-600 px-10 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/30"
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
              Book Your Strategy Call
            </motion.button>
            
            <motion.button
              className="border-2 border-white text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-emerald-600 transition-all duration-300 transform hover:scale-105"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400 }}
              onClick={() => {
                const section = document.getElementById('problem');
                if (section) {
                  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              Learn More First
            </motion.button>
          </motion.div>

          <motion.p
            className="text-sm opacity-80 mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            30-day satisfaction guarantee • No long-term contracts • Cancel anytime
          </motion.p>
        </div>
      </div>
    </section>
  )
}
