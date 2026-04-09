import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

export default function Objections() {
  const objections = [
    {
      icon: '🤔',
      question: 'What if I already have an internal team?',
      answer: 'Perfect! We can augment your existing team during peak times, handle overflow, or take over specific channels entirely.',
      detail: 'Flexible integration with your current setup'
    },
    {
      icon: '⏰',
      question: 'What if my issues are urgent?',
      answer: 'Our 15-minute response guarantee applies to all issues. Urgent cases get immediate escalation to senior specialists.',
      detail: 'Priority handling for critical issues'
    },
    {
      icon: '📧',
      question: 'What if I prefer email over chat?',
      answer: 'We support all channels: email, chat, phone, social media, and more. You choose what works best for your customers.',
      detail: 'Omnichannel support included'
    },
    {
      icon: '🔒',
      question: 'What about data security and compliance?',
      answer: 'We follow enterprise-grade security protocols and can meet any compliance requirements your industry demands.',
      detail: 'SOC 2, GDPR, HIPAA compliant options'
    }
  ]

  return (
    <AnimatedSection id="objections" className="py-20 bg-premium-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-premium-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Common Questions & Concerns
          </motion.h2>
          <motion.p
            className="text-xl text-premium-muted max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            We understand you might have reservations. Here's what you need to know.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {objections.map((objection, index) => (
            <motion.div
              key={objection.question}
              className="premium-card p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-4xl mb-4">{objection.icon}</div>
              <h3 className="text-2xl font-bold text-premium-text mb-4">{objection.question}</h3>
              <p className="text-premium-muted mb-6">{objection.answer}</p>
              <div className="bg-premium-surface border-l-4 border-premium-accent2 p-4 rounded-lg">
                <p className="text-sm text-premium-muted font-medium">
                  {objection.detail}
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
          <p className="text-xl text-premium-muted mb-8">Still have questions? Let's discuss them personally.</p>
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
            Book Your Consultation
          </motion.button>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}